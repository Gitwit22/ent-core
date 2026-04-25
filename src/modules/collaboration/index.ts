import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { createModulePlugin } from "../../common/modulePlugin.js";

const activitySchema = z.object({
  id: z.string(),
  projectId: z.string(),
  userId: z.string(),
  action: z.string(),
  at: z.string()
});

const basePlugin = createModulePlugin({
  moduleName: "collaboration",
  summary: "Project collaboration and audit history",
  capabilities: ["sharing", "comments", "edit locks", "version history", "invite links"]
});

export const collaborationModule: FastifyPluginAsync = async (app) => {
  await app.register(basePlugin);

  app.get("/:projectId/activity", async (request) => {
    const params = z.object({ projectId: z.string() }).parse(request.params);

    return [
      activitySchema.parse({
        id: "act_01",
        projectId: params.projectId,
        userId: "user_editor",
        action: "updated transition on clip_01",
        at: new Date().toISOString()
      })
    ];
  });
};
