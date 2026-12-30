import cors from "cors";
import express from "express";
import helmet from "helmet";
import { errorHandler } from "./middleware/errorHandler.ts";
import { AppError } from "./utils/AppError.ts";

export function createApp(clientOrigin: string): express.Express {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: clientOrigin, credentials: true }));
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res): void => {
    res.status(200).json({ success: true, data: { status: "ok" } });
  });

  app.use((_req, _res, next): void => {
    next(new AppError("Route not found", 404, "NOT_FOUND"));
  });
  app.use(errorHandler);

  return app;
}
