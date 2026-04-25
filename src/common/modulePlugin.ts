import type { FastifyPluginAsync } from "fastify";

type ModuleOptions = {
  moduleName: string;
  summary: string;
  capabilities: string[];
};

export function createModulePlugin(options: ModuleOptions): FastifyPluginAsync {
  const plugin: FastifyPluginAsync = async (app) => {
    app.get("/health", async () => ({
      module: options.moduleName,
      status: "ok"
    }));

    app.get("/meta", async () => ({
      module: options.moduleName,
      summary: options.summary,
      capabilities: options.capabilities
    }));
  };

  return plugin;
}
