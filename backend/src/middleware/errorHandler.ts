import type { ErrorRequestHandler } from "express";
import { AppError } from "../utils/AppError.ts";
import { logger } from "../utils/logger.ts";

export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next): void => {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      success: false,
      error: { message: error.message, code: error.code }
    });
    return;
  }

  if (error instanceof SyntaxError && "status" in error && error.status === 400) {
    res.status(400).json({
      success: false,
      error: { message: "Invalid JSON body", code: "INVALID_JSON" }
    });
    return;
  }

  if (error instanceof Error && "type" in error && error.type === "entity.too.large") {
    res.status(413).json({
      success: false,
      error: { message: "Request body is too large", code: "BODY_TOO_LARGE" }
    });
    return;
  }

  if (
    error instanceof Error &&
    "type" in error &&
    (error.type === "charset.unsupported" || error.type === "encoding.unsupported")
  ) {
    res.status(415).json({
      success: false,
      error: { message: "Unsupported charset or content encoding", code: "UNSUPPORTED_MEDIA_TYPE" }
    });
    return;
  }

  logger.error({ errorName: error instanceof Error ? error.name : "UnknownError" }, "Unhandled request error");
  res.status(500).json({
    success: false,
    error: { message: "Internal server error", code: "INTERNAL_SERVER_ERROR" }
  });
};
