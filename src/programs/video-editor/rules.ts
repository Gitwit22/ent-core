import type { ProgramType } from "../../common/domain.js";

export const videoEditorProgram: {
  key: ProgramType;
  allowedAssetKinds: string[];
  defaultExportPresets: string[];
} = {
  key: "video_editor",
  allowedAssetKinds: ["video", "audio", "image", "subtitle", "thumbnail", "ai_clip", "export"],
  defaultExportPresets: ["mp4_h264_4k", "mp4_h264_1080p", "webm_vp9_1080p"]
};
