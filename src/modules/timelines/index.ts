import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { createModulePlugin } from "../../common/modulePlugin.js";

const keyframeSchema = z.object({
  t: z.number().nonnegative(),
  value: z.number()
});

const clipSchema = z.object({
  id: z.string(),
  assetId: z.string(),
  layer: z.number().int().nonnegative(),
  startMs: z.number().int().nonnegative(),
  endMs: z.number().int().nonnegative(),
  volume: z.number().min(0).max(1),
  crop: z.object({ x: z.number(), y: z.number(), w: z.number(), h: z.number() }).nullable(),
  position: z.object({ x: z.number(), y: z.number() }).nullable(),
  effects: z.array(z.string()),
  transitions: z.array(z.string()),
  automation: z.record(z.array(keyframeSchema))
});

const timelineSchema = z.object({
  projectId: z.string(),
  tracks: z.array(
    z.object({
      id: z.string(),
      type: z.enum(["audio", "video", "caption"]),
      clips: z.array(clipSchema)
    })
  ),
  captions: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
      startMs: z.number().int().nonnegative(),
      endMs: z.number().int().nonnegative()
    })
  )
});

const basePlugin = createModulePlugin({
  moduleName: "timelines",
  summary: "Shared composition engine for tracks, clips, and automation",
  capabilities: ["tracks", "clips/layers", "effects/transitions", "captions", "keyframes"]
});

export const timelinesModule: FastifyPluginAsync = async (app) => {
  await app.register(basePlugin);

  app.get("/:projectId", async (request) => {
    const params = z.object({ projectId: z.string() }).parse(request.params);

    return timelineSchema.parse({
      projectId: params.projectId,
      tracks: [
        {
          id: "track_video_01",
          type: "video",
          clips: [
            {
              id: "clip_01",
              assetId: "asset_01",
              layer: 1,
              startMs: 0,
              endMs: 12000,
              volume: 1,
              crop: null,
              position: { x: 0, y: 0 },
              effects: ["stabilize"],
              transitions: ["crossfade"],
              automation: {
                opacity: [
                  { t: 0, value: 0 },
                  { t: 500, value: 1 }
                ]
              }
            }
          ]
        }
      ],
      captions: [
        {
          id: "caption_01",
          text: "Opening title",
          startMs: 1000,
          endMs: 4000
        }
      ]
    });
  });
};
