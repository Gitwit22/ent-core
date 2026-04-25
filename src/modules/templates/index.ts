import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { ProgramTypes } from "../../common/domain.js";
import { createModulePlugin } from "../../common/modulePlugin.js";

const templateSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.enum([
    "intro_template",
    "lower_third",
    "transition",
    "beat_template",
    "export_preset",
    "caption_style",
    "starter_kit"
  ]),
  programType: z.enum(ProgramTypes),
  isGlobal: z.boolean()
});

const basePlugin = createModulePlugin({
  moduleName: "templates",
  summary: "Reusable templates and presets across programs",
  capabilities: ["motion templates", "audio beat templates", "export presets", "starter kits"]
});

export const templatesModule: FastifyPluginAsync = async (app) => {
  await app.register(basePlugin);

  app.get("/", async () => [
    templateSchema.parse({
      id: "tpl_01",
      name: "Cinematic Intro 01",
      category: "intro_template",
      programType: "movie_maker",
      isGlobal: true
    })
  ]);
};
