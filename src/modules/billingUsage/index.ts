import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { createModulePlugin } from "../../common/modulePlugin.js";

const usageSchema = z.object({
  organizationId: z.string(),
  storageBytes: z.number().int().nonnegative(),
  exportMinutes: z.number().nonnegative(),
  aiCreditsUsed: z.number().nonnegative(),
  renderMinutes: z.number().nonnegative(),
  projectCount: z.number().int().nonnegative(),
  seatsUsed: z.number().int().nonnegative(),
  updatedAt: z.string()
});

const basePlugin = createModulePlugin({
  moduleName: "billingUsage",
  summary: "Usage metering for storage, renders, exports, AI, and seats",
  capabilities: ["usage aggregation", "billing hooks", "subscription readiness"]
});

export const billingUsageModule: FastifyPluginAsync = async (app) => {
  await app.register(basePlugin);

  app.get("/:organizationId", async (request) => {
    const params = z.object({ organizationId: z.string() }).parse(request.params);

    return usageSchema.parse({
      organizationId: params.organizationId,
      storageBytes: 78_000_000_000,
      exportMinutes: 126.5,
      aiCreditsUsed: 2250,
      renderMinutes: 89.3,
      projectCount: 41,
      seatsUsed: 14,
      updatedAt: new Date().toISOString()
    });
  });
};
