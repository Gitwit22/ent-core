import type { ProgramType } from "../../common/domain.js";

export const musicStudioProgram: {
  key: ProgramType;
  allowedAssetKinds: string[];
  defaultExportPresets: string[];
} = {
  key: "music_studio",
  allowedAssetKinds: ["audio", "stem", "sfx", "subtitle", "thumbnail", "export"],
  defaultExportPresets: ["wav_48k_master", "mp3_320", "aac_stream"]
};
