import { buildApp } from "./server.js";

const DEFAULT_PORT = 4000;

async function main() {
  const app = await buildApp();
  const port = Number(process.env.PORT ?? DEFAULT_PORT);
  const host = "0.0.0.0";

  await app.listen({ port, host });
}

main().catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error);
  process.exit(1);
});
