import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { AssetTypes } from "../../common/domain.js";
import { buildR2Path } from "../../common/r2Paths.js";
import { createModulePlugin } from "../../common/modulePlugin.js";

const assetSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  ownerId: z.string(),
  orgId: z.string(),
  type: z.enum(AssetTypes),
  mimeType: z.string(),
  bytes: z.number().int().nonnegative(),
  r2Path: z.string(),
  createdAt: z.string()
});

const basePlugin = createModulePlugin({
  moduleName: "assets",
  summary: "Media metadata layer with R2 storage paths",
  capabilities: [
    "audio/video/image/thumbnails/subtitles/stems/sfx",
    "ai-generated clips",
    "exports"
  ]
});

export const assetsModule: FastifyPluginAsync = async (app) => {
  await app.register(basePlugin);

  app.get("/sample-r2-path", async () => ({
    uploadPath: buildR2Path({
      orgId: "org_demo",
      userId: "user_demo",
      projectId: "project_demo",
      area: "uploads"
    }),
    renderPath: buildR2Path({
      orgId: "org_demo",
      userId: "user_demo",
      projectId: "project_demo",
      area: "renders"
    })
  }));

  app.get("/:assetId", async (request) => {
    const params = z.object({ assetId: z.string() }).parse(request.params);
    return assetSchema.parse({
      id: params.assetId,
      projectId: "project_demo",
      ownerId: "user_demo",
      orgId: "org_demo",
      type: "video",
      mimeType: "video/mp4",
      bytes: 15000000,
      r2Path: buildR2Path({
        orgId: "org_demo",
        userId: "user_demo",
        projectId: "project_demo",
        area: "uploads",
        fileName: "clip-001.mp4"
      }),
      createdAt: new Date().toISOString()
    });
  });
};
