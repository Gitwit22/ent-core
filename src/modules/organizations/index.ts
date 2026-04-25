import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { createModulePlugin } from "../../common/modulePlugin.js";

const orgSchema = z.object({
  id: z.string(),
  name: z.string(),
  seats: z.number().int().nonnegative(),
  createdAt: z.string()
});

const basePlugin = createModulePlugin({
  moduleName: "organizations",
  summary: "Workspace and organization tenancy",
  capabilities: ["organizations", "seat limits", "workspace ownership"]
});

export const organizationsModule: FastifyPluginAsync = async (app) => {
  await app.register(basePlugin);

  app.get("/", async () => [
    orgSchema.parse({
      id: "org_demo",
      name: "Demo Org",
      seats: 12,
      createdAt: new Date().toISOString()
    })
  ]);
};
