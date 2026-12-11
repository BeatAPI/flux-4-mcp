export const SERVER_NAME = "beatapi-flux-4-mcp";
export const SERVER_VERSION = "1.1.0";
export const DEFAULT_BASE_URL = 'https://api.beatapi.io';
export const DEFAULT_MODEL = "flux-3.1-image";
export const MODEL_ENDPOINT = "/v1/images/tasks";
export const LIVE_PAGE_URL = "https://beatapi.io/flux-3-1-image-api";

export const MODEL_SPECS = {
  "displayName": "Flux 4",
  "status": "watchlist",
  "watchlistNote": "Black Forest Labs has not published a public FLUX 4 API yet. This repository does not fabricate FLUX 4 specs or pricing: it ships production-tested integrations targeting BeatAPI’s live **FLUX 3.1 Image** (`flux-3.1-image`) endpoint today (Fast 1K **$0.015**, Quality 1K **$0.03**, up to 4K, 10 free reference images), with a `BEATAPI_MODEL` override ready for Day-0 switching when FLUX 4 launches.",
  "maker": "Black Forest Labs (FLUX)",
  "defaultModel": "flux-3.1-image",
  "supportedLiveModels": [
    "flux-3.1-image"
  ],
  "endpoint": "POST /v1/images/tasks",
  "pollEndpoint": "GET /v1/tasks/{task_id}",
  "uploadEndpoint": "POST /v1/files",
  "resolutions": [
    "1K",
    "2K",
    "4K"
  ],
  "aspectRatios": [
    "21:9",
    "2:1",
    "16:9",
    "3:2",
    "7:5",
    "4:3",
    "5:4",
    "1:1",
    "4:5",
    "3:4",
    "5:7",
    "2:3",
    "9:16",
    "1:2"
  ],
  "maxReferenceImages": 10,
  "pricingSummary": "Live FLUX 3.1 Image on BeatAPI: Fast 1K $0.015 · 2K $0.04 · 4K $0.11; Quality 1K $0.03 · 2K $0.06 · 4K $0.28 (up to 10 refs free)",
  "pricingTable": [
    {
      "tier": "1K Fast (flux-3.1-image)",
      "rate": 0.015,
      "note": "Fast mode, up to 10 reference images at $0 extra"
    },
    {
      "tier": "2K Fast (flux-3.1-image)",
      "rate": 0.04,
      "note": "Fast mode at native 2K"
    },
    {
      "tier": "4K Fast (flux-3.1-image)",
      "rate": 0.11,
      "note": "Fast mode at native 4K"
    },
    {
      "tier": "1K Quality (flux-3.1-image)",
      "rate": 0.03,
      "note": "Max detail & typography mode"
    },
    {
      "tier": "2K Quality (flux-3.1-image)",
      "rate": 0.06,
      "note": "Max detail at native 2K"
    },
    {
      "tier": "4K Quality (flux-3.1-image)",
      "rate": 0.28,
      "note": "Studio 4K Quality mode"
    }
  ],
  "livePageUrl": "https://beatapi.io/flux-3-1-image-api",
  "modelsDirectoryUrl": "https://beatapi.io/models",
  "apiKeysUrl": "https://beatapi.io/dashboard/apikeys"
} as const;

export function resolveBaseUrl(override?: string): string {
  return (override ?? process.env.BEATAPI_BASE_URL ?? DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
}

export function resolveApiKey(override?: string): string | undefined {
  const val = (override ?? process.env.BEATAPI_API_KEY ?? '').trim();
  return val.length > 0 ? val : undefined;
}

export function resolveModel(explicit?: string): string {
  const val = (explicit ?? process.env.BEATAPI_MODEL ?? DEFAULT_MODEL).trim();
  return val.length > 0 ? val : DEFAULT_MODEL;
}
