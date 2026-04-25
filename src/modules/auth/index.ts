import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { RoleTypes } from "../../common/domain.js";
import { createModulePlugin } from "../../common/modulePlugin.js";

const appAccessSchema = z.object({
  music_studio: z.boolean(),
  movie_maker: z.boolean(),
  video_editor: z.boolean()
});

const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  role: z.enum(RoleTypes),
  appAccess: appAccessSchema
});

const baseAuthPlugin = createModulePlugin({
  moduleName: "auth",
  summary: "Single identity layer across all programs",
  capabilities: [
    "users",
    "organizations/workspaces",
    "roles: owner/editor/viewer/admin",
    "app access flags"
  ]
});

export const authModule: FastifyPluginAsync = async (app) => {
  await app.register(baseAuthPlugin);

  app.get("/me", async () => {
    const sample = {
      id: "user_demo",
      email: "owner@example.com",
      role: "owner",
      appAccess: {
        music_studio: true,
        movie_maker: true,
        video_editor: true
      }
    };

    return userSchema.parse(sample);
  });
};
