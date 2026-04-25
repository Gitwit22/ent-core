import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { AIJobTypes, RenderJobStatuses } from "../../common/domain.js";
import { createModulePlugin } from "../../common/modulePlugin.js";

const aiJobSchema = z.object({
  id: z.string(),
  type: z.enum(AIJobTypes),
  provider: z.string(),
  prompt: z.string(),
  inputFiles: z.array(z.string()),
  outputFiles: z.array(z.string()),
  costEstimateUsd: z.number().nonnegative(),
  status: z.enum(RenderJobStatuses),
  userId: z.string(),
  projectId: z.string(),
  createdAt: z.string(),
  updatedAt: z.string()
});

const basePlugin = createModulePlugin({
  moduleName: "aiJobs",
  summary: "Shared AI generation and enhancement job system",
  capabilities: [
    "text/image/video/audio generation",
    "enhancement pipelines",
    "cost tracking",
    "provider abstraction"
  ]
});

export const aiJobsModule: FastifyPluginAsync = async (app) => {
  await app.register(basePlugin);

  app.get("/:jobId", async (request) => {
    const params = z.object({ jobId: z.string() }).parse(request.params);

    return aiJobSchema.parse({
      id: params.jobId,
      type: "text_to_video",
      provider: "runway",
      prompt: "A cinematic sunrise over a futuristic city",
      inputFiles: ["asset_input_01"],
      outputFiles: ["asset_output_01"],
      costEstimateUsd: 2.45,
      status: "queued",
      userId: "user_demo",
      projectId: "project_demo",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  });
};
