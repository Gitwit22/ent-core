import type { ProgramType } from "../../common/domain.js";

export const movieMakerProgram: {
  key: ProgramType;
  allowedAssetKinds: string[];
  defaultExportPresets: string[];
} = {
  key: "movie_maker",
  allowedAssetKinds: ["video", "audio", "image", "subtitle", "thumbnail", "ai_clip", "export"],
  defaultExportPresets: ["mp4_h264_1080p", "prores_422_hq", "dcp_2k"]
};
