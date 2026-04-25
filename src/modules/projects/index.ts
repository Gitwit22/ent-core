import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { ProgramTypes, ProjectStatuses } from "../../common/domain.js";
import { createModulePlugin } from "../../common/modulePlugin.js";

const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  ownerId: z.string(),
  organizationId: z.string(),
  programType: z.enum(ProgramTypes),
  collaborators: z.array(z.string()),
  status: z.enum(ProjectStatuses),
  createdAt: z.string(),
  updatedAt: z.string()
});

const basePlugin = createModulePlugin({
  moduleName: "projects",
  summary: "Cross-program project system",
  capabilities: ["project metadata", "program type", "collaborators", "status lifecycle"]
});

export const projectsModule: FastifyPluginAsync = async (app) => {
  await app.register(basePlugin);

  app.get("/:projectId", async (request) => {
    const params = z.object({ projectId: z.string() }).parse(request.params);
    const now = new Date().toISOString();

    return projectSchema.parse({
      id: params.projectId,
      name: "Shared Project Demo",
      ownerId: "user_demo",
      organizationId: "org_demo",
      programType: "video_editor",
      collaborators: ["user_demo", "user_editor"],
      status: "active",
      createdAt: now,
      updatedAt: now
    });
  });
};
