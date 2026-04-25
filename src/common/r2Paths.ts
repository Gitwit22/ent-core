type R2PathInput = {
  orgId: string;
  userId: string;
  projectId: string;
  area: "uploads" | "renders" | "exports" | "thumbnails";
  fileName?: string;
};

export function buildR2Path(input: R2PathInput): string {
  const base = [
    "programs",
    "media-core",
    "orgs",
    input.orgId,
    "users",
    input.userId,
    "projects",
    input.projectId,
    input.area
  ];

  if (!input.fileName) {
    return `${base.join("/")}/`;
  }

  return `${base.join("/")}/${input.fileName}`;
}
