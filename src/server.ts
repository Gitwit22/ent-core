import Fastify from "fastify";
import cors from "@fastify/cors";
import sensible from "@fastify/sensible";
import { authModule } from "./modules/auth/index.js";
import { organizationsModule } from "./modules/organizations/index.js";
import { projectsModule } from "./modules/projects/index.js";
import { assetsModule } from "./modules/assets/index.js";
import { timelinesModule } from "./modules/timelines/index.js";
import { renderJobsModule } from "./modules/renderJobs/index.js";
import { aiJobsModule } from "./modules/aiJobs/index.js";
import { billingUsageModule } from "./modules/billingUsage/index.js";
import { collaborationModule } from "./modules/collaboration/index.js";
import { templatesModule } from "./modules/templates/index.js";
import { exportsModule } from "./modules/exports/index.js";

export async function buildApp() {
  const app = Fastify({
    logger: true
  });

  await app.register(cors, {
    origin: true,
    credentials: true
  });

  await app.register(sensible);

  app.get("/health", async () => ({
    service: "nxt-lvl-media-core-api",
    status: "ok",
    timestamp: new Date().toISOString()
  }));

  await app.register(authModule, { prefix: "/v1/auth" });
  await app.register(organizationsModule, { prefix: "/v1/organizations" });
  await app.register(projectsModule, { prefix: "/v1/projects" });
  await app.register(assetsModule, { prefix: "/v1/assets" });
  await app.register(timelinesModule, { prefix: "/v1/timelines" });
  await app.register(renderJobsModule, { prefix: "/v1/render-jobs" });
  await app.register(aiJobsModule, { prefix: "/v1/ai-jobs" });
  await app.register(billingUsageModule, { prefix: "/v1/billing-usage" });
  await app.register(collaborationModule, { prefix: "/v1/collaboration" });
  await app.register(templatesModule, { prefix: "/v1/templates" });
  await app.register(exportsModule, { prefix: "/v1/exports" });

  return app;
}
