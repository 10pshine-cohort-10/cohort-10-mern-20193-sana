import dns from 'node:dns';

dns.setServers(['8.8.8.8', '1.1.1.1']);

// Other imports and server initialization

import "dotenv/config";
import { createApp } from "./app.ts";
import { connectDatabase } from "./config/database.ts";
import { logger } from "./utils/logger.ts";

async function startServer(): Promise<void> {
  const mongoUri = process.env.MONGODB_URI;
  const clientOrigin = process.env.CLIENT_ORIGIN;
  const port = Number(process.env.PORT ?? "5000");

  if (!mongoUri || !clientOrigin || !Number.isInteger(port) || port < 1 || port > 65535) {
    logger.error("Set MONGODB_URI and CLIENT_ORIGIN and provide a valid PORT");
    process.exitCode = 1;
    return;
  }

  await connectDatabase(mongoUri);
  logger.info("Connected to MongoDB");
  const server = createApp(clientOrigin).listen(port, (): void => {
    logger.info({ port }, "Server listening");
  });
  server.on("error", (error: NodeJS.ErrnoException): void => {
    logger.error({ code: error.code }, "Server failed to listen");
    process.exit(1);
  });
}

startServer().catch((error: unknown): void => {
  logger.error({ errorName: error instanceof Error ? error.name : "UnknownError" }, "Server startup failed; check configuration and MongoDB connectivity");
  process.exitCode = 1;
});
