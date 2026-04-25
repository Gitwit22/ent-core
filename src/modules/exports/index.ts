import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { createModulePlugin } from "../../common/modulePlugin.js";

const exportSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  renderJobId: z.string(),
  format: z.string(),
  downloadUrl: z.string().url(),
  createdAt: z.string()
});

const basePlugin = createModulePlugin({
  moduleName: "exports",
  summary: "Final export registry and download links",
  capabilities: ["format catalog", "signed links", "download audit"]
});

export const exportsModule: FastifyPluginAsync = async (app) => {
  await app.register(basePlugin);

  app.get("/:exportId", async (request) => {
    const params = z.object({ exportId: z.string() }).parse(request.params);

    return exportSchema.parse({
      id: params.exportId,
      projectId: "project_demo",
      renderJobId: "render_demo",
      format: "mp4_h264_1080p",
      downloadUrl: "https://cdn.example.com/exports/render_demo.mp4",
      createdAt: new Date().toISOString()
    });
  });
};
