export const ProgramTypes = ["music_studio", "movie_maker", "video_editor"] as const;
export type ProgramType = (typeof ProgramTypes)[number];

export const RoleTypes = ["owner", "editor", "viewer", "admin"] as const;
export type RoleType = (typeof RoleTypes)[number];

export const ProjectStatuses = [
  "draft",
  "active",
  "rendering",
  "completed",
  "archived"
] as const;
export type ProjectStatus = (typeof ProjectStatuses)[number];

export const RenderJobStatuses = ["queued", "processing", "completed", "failed"] as const;
export type RenderJobStatus = (typeof RenderJobStatuses)[number];

export const AssetTypes = [
  "audio",
  "video",
  "image",
  "thumbnail",
  "subtitle",
  "stem",
  "sfx",
  "ai_clip",
  "export"
] as const;
export type AssetType = (typeof AssetTypes)[number];

export const AIJobTypes = [
  "audio_cleanup",
  "beat_stem_separation",
  "video_enhancement",
  "scene_generation",
  "subtitles_captions",
  "special_effects",
  "image_to_video",
  "text_to_video",
  "voice_generation",
  "script_generation"
] as const;
export type AIJobType = (typeof AIJobTypes)[number];
