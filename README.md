<p align="center">
  <img src="assets/banner.svg" alt="Flux 4 / FLUX.4 MCP Server by BeatAPI" width="100%" />
</p>

# Flux 4 / FLUX.4 API MCP Server — Claude, Cursor & Windsurf (by BeatAPI)

[![CI](https://github.com/BeatAPI/flux-4-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/flux-4-mcp/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/flux-4-mcp?style=flat-square&color=1258ff)](https://github.com/BeatAPI/flux-4-mcp/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/flux-3-1-image-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-Listed-6366f1?style=flat-square)](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.BeatAPI%2Fflux-4-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**[Connect to Hosted MCP](https://beatapi.io/mcp)** in any Streamable HTTP client with a private Bearer credential, or run this local MCP server for model-specific tools and offline pricing inspection. [Client setup guide](https://docs.beatapi.io/integrations/mcp)

> **Watchlist Notice:** Black Forest Labs has not published a public FLUX 4 API yet. This repository does not fabricate FLUX 4 specs or pricing: it ships production-tested integrations targeting BeatAPI’s live **FLUX 3.1 Image** (`flux-3.1-image`) endpoint today (Fast 1K **$0.015**, Quality 1K **$0.03**, up to 4K, 10 free reference images), with a `BEATAPI_MODEL` override ready for Day-0 switching when FLUX 4 launches.

Production-ready **TypeScript Model Context Protocol (MCP) server** for **Flux 4 / FLUX.4** on BeatAPI (`POST /v1/images/tasks`, default model `flux-3.1-image`). Supports both **stdio** (Claude Desktop, Claude Code, Cursor, Windsurf, Cline, Glama) and **Streamable HTTP** (`/mcp`) with built-in `Idempotency-Key` protection, local file uploads via `POST /v1/files`, and zero-key offline pricing inspection.

- **Model Page & Docs:** [beatapi.io/flux-3-1-image-api](https://beatapi.io/flux-3-1-image-api)
- **66+ Verified Prompt Gallery (EN/ZH/JA):** [beatapi.io/flux-3-1-prompts](https://beatapi.io/flux-3-1-prompts)
- **Official Launch & SDK 3.8.0 Guide:** [What Is FLUX 3.1 Image? Fast vs Quality Modes, Pricing & Prompts](https://beatapi.io/blog/what-is-flux-3-1-image)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Claude / Cursor / Windsurf / Cline"] --> B["BeatAPI Flux 4 MCP Server"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=flux-3.1-image"| D["POST /v1/images/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["PNG / JPEG Image URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Why Use BeatAPI for Flux 4?

| Capability | BeatAPI (`flux-3.1-image`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 1K Fast (flux-3.1-image): **$0.015**/img · 2K Fast (flux-3.1-image): **$0.04**/img · 4K Fast (flux-3.1-image): **$0.11**/img | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Direct Black Forest Labs FLUX 3.1 Fast & Quality pricing with 10 free reference images and unified BeatAPI billing | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks image, video, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `1K Fast (flux-3.1-image)` | **$0.015** / image | Fast mode, up to 10 reference images at $0 extra |
| `2K Fast (flux-3.1-image)` | **$0.04** / image | Fast mode at native 2K |
| `4K Fast (flux-3.1-image)` | **$0.11** / image | Fast mode at native 4K |
| `1K Quality (flux-3.1-image)` | **$0.03** / image | Max detail & typography mode |
| `2K Quality (flux-3.1-image)` | **$0.06** / image | Max detail at native 2K |
| `4K Quality (flux-3.1-image)` | **$0.28** / image | Studio 4K Quality mode |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one Bearer API key across all video, image, audio, and LLM endpoints.

## Available MCP Tools & Resources

| Tool | BeatAPI Endpoint | Description |
| --- | --- | --- |
| `flux4_generate_image` | `POST /v1/images/tasks` | Generate 1K, 2K, or 4K PNG/JPEG images from text across 11 aspect ratios. |
| `flux4_edit_image` | `POST /v1/images/tasks` | Edit, relight, or remix 1 to 10 reference images in 1K–4K resolution. |
| `flux4_get_task` | `GET /v1/tasks/{task_id}` | Fetch task status, usage receipt, and final image URL (optional `wait_until_done`). |
| `flux4_upload_file` | `POST /v1/files` | Upload a local PNG/JPEG/WebP file (≤50 MB) and receive a public HTTPS URL. |
| `flux4_pricing_and_specs` | *(offline, zero-key)* | Inspect live BeatAPI `flux-3.1-image` specs, watchlist status, and verified per-image rates. |

- **MCP Resource:** `flux-4://specs` — machine-readable JSON contract, live model list, and pricing tiers.

## Quick Start

### 1. Claude Desktop / Cursor / Windsurf / Cline (`mcp.json`)

```json
{
  "mcpServers": {
    "flux-4": {
      "command": "npx",
      "args": ["-y", "github:BeatAPI/flux-4-mcp"],
      "env": {
        "BEATAPI_API_KEY": "sk-your-beatapi-key"
      }
    }
  }
}
```

### 2. Claude Code CLI

```bash
claude mcp add flux-4 -e BEATAPI_API_KEY=sk-your-beatapi-key -- npx -y github:BeatAPI/flux-4-mcp
```

### 3. Run Locally from Source (stdio & Streamable HTTP)

```bash
git clone https://github.com/BeatAPI/flux-4-mcp.git
cd flux-4-mcp
npm install && npm test
BEATAPI_API_KEY=sk-your-key npm start            # stdio transport (default)
BEATAPI_API_KEY=sk-your-key npm run start:http   # Streamable HTTP at http://localhost:8000/mcp
```

### 4. Docker (stdio & HTTP)

```bash
docker build -t beatapi-flux-4-mcp .

# Stdio mode (Claude Desktop / Glama inspection)
docker run --rm -i -e BEATAPI_API_KEY="$BEATAPI_API_KEY" beatapi-flux-4-mcp

# Streamable HTTP mode (remote gateways)
docker run --rm -p 8000:8000 -e MCP_TRANSPORT=http -e BEATAPI_API_KEY="$BEATAPI_API_KEY" beatapi-flux-4-mcp
```

## Example Agent Prompts

- *"Run `flux4_pricing_and_specs` to compare 1K, 2K, 4K BeatAPI pricing before generating."*
- *"Generate a 1K 16:9 editorial product shot of matte titanium headphones on dark slate with `flux4_generate_image`."*
- *"Upload `./product.png` and `./background.png` via `flux4_upload_file`, then composite them with natural window shadows using `flux4_edit_image`."*
- *"Generate a quick draft with `quality: "fast"` first, then re-render the final hero shot at 4K with `quality: "quality"`."*

## Production Prompt & Workflow Cookbook (FLUX 3.1 Image / Flux 4 Watchlist)

Live `flux-3.1-image` on BeatAPI pairs **Black Forest Labs' sharpest typography and photorealism** with zero-cost multi-image references:

### Recipe 1: Fast-Draft → Quality-Hero Two-Stage Pipeline
- Iterate composition at `quality: "fast"`, `resolution: "1K"` (**$0.015/img**), then lock the winning prompt at `quality: "quality"`, `resolution: "2K"` (**$0.06/img**) or `4K` (**$0.28/img**):
  > *"Minimalist Swiss exhibition poster for 'AUTUMN ARCHITECTURE 2026', bold grotesque typography in matte black on warm cotton paper, dramatic raking sunlight."*

### Recipe 2: Zero-Cost 10-Reference Style & Brand Editing
- Pass up to 10 public HTTPS reference images (>= 256 px per side) via `images` — reference images are **never billed extra** on `flux-3.1-image`.

### Recipe 3: Exact Aspect Ratio Selection (14 Explicit Ratios)
- `flux-3.1-image` does not use `auto`: pick explicitly from `21:9`, `16:9`, `3:2`, `4:3`, `1:1`, `4:5`, `9:16`, or `1:2`, and choose `output_format: "png"` when lossless edges matter.

## Raw BeatAPI REST Equivalent

```bash
curl -sS -X POST "https://api.beatapi.io/v1/images/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "flux-3.1-image",
    "prompt": "Minimalist architectural studio photo of a cobalt glass decanter on travertine stone, morning sun.",
    "resolution": "1K",
    "aspect_ratio": "1:1",
    "quality": "quality",
    "output_format": "jpeg"
  }'
```

## Configuration

| Environment Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). `flux4_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `flux-3.1-image` | Runtime model override for Day-0 switching (live options: `flux-3.1-image`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) to serve Streamable HTTP MCP at `/mcp`. |
| `PORT` | `8000` | HTTP port when running in Streamable HTTP mode. |

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/images/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `flux-3.1-image` (selectable live models: `flux-3.1-image`)
- Supports two explicit `quality` tiers: `"quality"` (default, strongest typography & micro-detail) and `"fast"` (up to 60% cheaper at 4K).
- Up to 10 reference images (each >= 256 px per side) can be supplied via `images` for editing or composition at $0 extra charge.
- No `"auto"` aspect ratio — text-to-image defaults to `"1:1"` and supports 14 explicit ratios from `"21:9"` to `"1:2"`.
- Supports `output_format: "jpeg"` (default) or `"png"` with automatic 100% refunds on failed jobs.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is Flux 4 / FLUX.4 officially released yet?
No. Black Forest Labs (FLUX) has not launched a confirmed public `flux-4` API endpoint yet. Rather than shipping fake placeholders, this MCP server runs today against BeatAPI’s live **`flux-3.1-image`** production route and lets you switch on Day 0 via `BEATAPI_MODEL`.

### 2. How much does it cost to run Flux 4 via BeatAPI?
Live FLUX 3.1 Image on BeatAPI: Fast 1K $0.015 · 2K $0.04 · 4K $0.11; Quality 1K $0.03 · 2K $0.06 · 4K $0.28 (up to 10 refs free). There is no monthly seat subscription—you only pay for succeeded output images.

### 3. How do I switch models when a new Flux 4 model ID launches?
Set `BEATAPI_MODEL=<new-model-id>` (or pass the `model` parameter directly in your MCP server). Because BeatAPI normalizes `POST /v1/images/tasks` and `GET /v1/tasks/{task_id}`, your integration keeps working without rewriting request or polling logic.

### 4. Does this support multi-image editing and 4K output?
Yes. Live `flux-3.1-image` supports text-to-image and multi-image editing with up to **10 reference images** at **1K, 2K, and 4K** in PNG or JPEG format.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Can I inspect pricing and specs before adding a BeatAPI API key?
Yes. The MCP server starts cleanly with no API key configured (passing Glama and local MCP inspection), and the read-only `flux4_pricing_and_specs` tool works offline without credentials.

## Testing

```bash
npm test
```

Runs strict TypeScript compilation (`tsc`) plus an end-to-end stdio JSON-RPC integration test (`initialize`, `tools/list`, and zero-key `flux4_pricing_and_specs`).

## Related BeatAPI Projects

- **Live BeatAPI Model Page & Playground:** [beatapi.io/flux-3-1-image-api](https://beatapi.io/flux-3-1-image-api)
- **FLUX 3.1 Prompts Gallery:** [beatapi.io/flux-3-1-prompts](https://beatapi.io/flux-3-1-prompts)
- **BeatAPI/awesome-flux-3-1-prompts:** [github.com/BeatAPI/awesome-flux-3-1-prompts](https://github.com/BeatAPI/awesome-flux-3-1-prompts)
- **What Is FLUX 3.1 Image?:** [beatapi.io/blog/what-is-flux-3-1-image](https://beatapi.io/blog/what-is-flux-3-1-image)
- **ComfyUI Custom Nodes:** [BeatAPI/flux-4-comfyui](https://github.com/BeatAPI/flux-4-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-flux-4](https://github.com/BeatAPI/n8n-nodes-flux-4)
- **Python / Node.js / cURL Starter Kit:** [BeatAPI/flux-4-api](https://github.com/BeatAPI/flux-4-api)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
