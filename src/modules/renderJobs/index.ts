import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { RenderJobStatuses } from "../../common/domain.js";
import { createModulePlugin } from "../../common/modulePlugin.js";

const renderJobSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  exportFormat: z.string(),
  progress: z.number().int().min(0).max(100),
  retries: z.number().int().nonnegative(),
  status: z.enum(RenderJobStatuses),
  finalFileLink: z.string().url().nullable(),
  callbackUrl: z.string().url().nullable(),
  createdAt: z.string(),
  updatedAt: z.string()
});

const basePlugin = createModulePlugin({
  moduleName: "renderJobs",
  summary: "Queue-based rendering/export orchestration",
  capabilities: ["queued processing", "retries", "status tracking", "callbacks/webhooks"]
});

export const renderJobsModule: FastifyPluginAsync = async (app) => {
  await app.register(basePlugin);

  app.get("/:jobId", async (request) => {
    const params = z.object({ jobId: z.string() }).parse(request.params);

    return renderJobSchema.parse({
      id: params.jobId,
      projectId: "project_demo",
      exportFormat: "mp4_h264_1080p",
      progress: 45,
      retries: 1,
      status: "processing",
      finalFileLink: null,
      callbackUrl: "https://example.com/webhooks/render-complete",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  });
};
