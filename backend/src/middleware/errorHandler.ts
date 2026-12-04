import type { NextFunction, Request, Response } from "express";

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ error: "API route not found." });
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error("[Express Error]", err.message);
  if (err.message.includes("Only JPEG, PNG, and WEBP")) {
    res.status(400).json({ error: err.message });
    return;
  }
  if (err.name === "MulterError") {
    res.status(400).json({ error: `Upload error: ${err.message}` });
    return;
  }
  res.status(500).json({ error: "Internal server error." });
}
