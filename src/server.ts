import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { BeatApiClient, BeatApiError, type BeatApiTask, extractOutputUrl } from './client.js';
import { LIVE_PAGE_URL, MODEL_SPECS, SERVER_NAME, SERVER_VERSION, resolveModel } from './config.js';

const httpsUrl = z.string().url().startsWith('https://');
const resolutionEnum = z.enum(["1K","2K","4K"] as [string, ...string[]]).default("1K");
const ratioEnum = z.enum(["21:9","2:1","16:9","3:2","7:5","4:3","5:4","1:1","4:5","3:4","5:7","2:3","9:16","1:2"] as [string, ...string[]]).default("1:1");
const formatEnum = z.enum(["jpeg","png"] as [string, ...string[]]).default("jpeg");
const qualityEnum = z.enum(["quality","fast"] as [string, ...string[]]).default("quality");


function okJson(data: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }] };
}

function errJson(err: unknown) {
  if (err instanceof BeatApiError) {
    return { isError: true, content: [{ type: 'text' as const, text: JSON.stringify({ error: err.message, status_code: err.statusCode, error_code: err.errorCode, docs: LIVE_PAGE_URL }, null, 2) }] };
  }
  return { isError: true, content: [{ type: 'text' as const, text: JSON.stringify({ error: err instanceof Error ? err.message : String(err) }, null, 2) }] };
}

function summarize(task: BeatApiTask) {
  return {
    task_id: task.id,
    status: task.status,
    stage: task.stage,
    model: task.model,
    image_url: extractOutputUrl(task),
    poll_after_seconds: task.poll_after_seconds ?? 4,
    usage: task.usage,
    error: task.error ?? (task.error_message ? { code: task.error_code, message: task.error_message } : null),
  };
}

async function submit(client: BeatApiClient, payload: Record<string, unknown>, wait: boolean, timeout: number) {
  const created = await client.createTask(payload);
  if (!wait) {
    return okJson({ ...summarize(created), next_step: `Call flux4_get_task with task_id="${created.id}".` });
  }
  return okJson(summarize(await client.pollUntilDone(created.id, timeout)));
}

export function createMcpServer(options?: { apiKey?: string; baseUrl?: string; localUploads?: boolean }): McpServer {
  const client = new BeatApiClient(options);
  const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION });

  server.resource('flux-4-specs', 'flux-4://specs', async (uri) => ({
    contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(MODEL_SPECS, null, 2) }],
  }));

  server.tool(
    'flux4_generate_image',
    'Generate a 1K–4K image from text via BeatAPI (Flux 4 · default model flux-3.1-image).',
    {
      prompt: z.string().min(1).max(5000),
      model: z.string().optional().describe('Optional BeatAPI model ID override (defaults to flux-3.1-image; also supports ).'),
      resolution: resolutionEnum,
      aspect_ratio: ratioEnum.optional(),
      output_format: formatEnum,
      quality: qualityEnum.optional(),
      
      callback_url: httpsUrl.optional(),
      wait_until_done: z.boolean().default(true),
      timeout_seconds: z.number().int().min(15).max(600).default(180),
    },
    async (args) => {
      try {
        const isGif = false;
        const payload: Record<string, unknown> = {
          model: resolveModel(args.model),
          prompt: args.prompt,
          output_format: args.output_format,
          ...(args.quality ? { quality: args.quality } : {}),
          ...(isGif ? {} : {
            resolution: args.resolution,
            aspect_ratio: args.aspect_ratio ?? "1:1",
          }),
          ...(args.callback_url ? { callback_url: args.callback_url } : {}),
        };
        return await submit(client, payload, args.wait_until_done, args.timeout_seconds);
      } catch (e) { return errJson(e); }
    },
  );

  server.tool(
    'flux4_edit_image',
    'Edit, mask, upscale, or remix 1 to 10 reference images via BeatAPI (flux-3.1-image).',
    {
      prompt: z.string().min(1).max(5000),
      images: z.array(httpsUrl).min(1).max(10).describe('1 to 10 public HTTPS PNG/JPEG/WebP reference image URLs.'),
      
      
      model: z.string().optional(),
      resolution: resolutionEnum,
      aspect_ratio: ratioEnum,
      output_format: formatEnum,
      quality: qualityEnum.optional(),
      callback_url: httpsUrl.optional(),
      wait_until_done: z.boolean().default(true),
      timeout_seconds: z.number().int().min(15).max(600).default(180),
    },
    async (args) => {
      try {
        const isLayers = false;
        return await submit(client, {
          model: resolveModel(args.model),
          prompt: args.prompt,
          images: args.images,
          
          aspect_ratio: args.aspect_ratio,
          resolution: args.resolution,
          output_format: args.output_format,
          ...(args.quality ? { quality: args.quality } : {}),
          ...(args.callback_url ? { callback_url: args.callback_url } : {}),
        }, args.wait_until_done, args.timeout_seconds);
      } catch (e) { return errJson(e); }
    },
  );

  server.tool(
    'flux4_get_task',
    'Check BeatAPI image task status and retrieve the output URL by task_id.',
    {
      task_id: z.string().min(1),
      wait_until_done: z.boolean().default(false),
      timeout_seconds: z.number().int().min(15).max(600).default(180),
    },
    async (args) => {
      try {
        const task = args.wait_until_done ? await client.pollUntilDone(args.task_id, args.timeout_seconds) : await client.getTask(args.task_id);
        return okJson(summarize(task));
      } catch (e) { return errJson(e); }
    },
  );

  if (options?.localUploads !== false) {
    server.tool(
      'flux4_upload_file',
      'Upload a local PNG/JPEG/WebP image (≤50 MB) to BeatAPI POST /v1/files and return a public HTTPS URL.',
      { file_path: z.string().min(1) },
      async (args) => {
        try { return okJson(await client.uploadFile(args.file_path)); } catch (e) { return errJson(e); }
      },
    );
  }

  server.tool(
    'flux4_pricing_and_specs',
    'Inspect Flux 4 watchlist specs, live BeatAPI models (flux-3.1-image), and pricing. Works without an API key.',
    {},
    async () => okJson(MODEL_SPECS),
  );

  return server;
}
