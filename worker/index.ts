/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { dueSourceJobs } from "../lib/operations/scheduler";

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  SEC_CONTACT_IDENTITY?: string;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

interface ScheduledController { scheduledTime: number; cron: string; }

async function enqueueScheduledSources(env: Env, scheduledTime: number) {
  const now = new Date(scheduledTime);
  const candidates = dueSourceJobs(now, { SEC_CONTACT_IDENTITY: env.SEC_CONTACT_IDENTITY });
  const statements = candidates.filter((candidate) => candidate.status === "ready").map((candidate) => env.DB.prepare(`
    INSERT OR IGNORE INTO jobs
      (id, idempotency_key, type, status, payload, attempts, max_attempts, run_after, created_at, updated_at)
    VALUES (?, ?, 'ingest', 'queued', ?, 0, 5, ?, ?, ?)
  `).bind(crypto.randomUUID(), candidate.idempotencyKey, JSON.stringify({ sourceId: candidate.sourceId, cadence: candidate.cadence, windowKey: candidate.windowKey }), scheduledTime, scheduledTime, scheduledTime));
  if (statements.length) await env.DB.batch(statements);
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async scheduled(controller: ScheduledController, env: Env, ctx: ExecutionContext) {
    ctx.waitUntil(enqueueScheduledSources(env, controller.scheduledTime));
  },
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    return handler.fetch(request, env, ctx);
  },
};

export default worker;
