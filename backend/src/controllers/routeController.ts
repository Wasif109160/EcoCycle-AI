import type { Request, Response } from "express";
import { z } from "zod";
import { getDrivingRoute } from "../services/routingService.js";

const CoordinateSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

const DirectionsRequestSchema = z.object({
  origin: CoordinateSchema,
  destination: CoordinateSchema,
});

export async function getDirections(req: Request, res: Response): Promise<void> {
  const parsed = DirectionsRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || "Invalid origin or destination coordinates.",
    });
    return;
  }

  const route = await getDrivingRoute(parsed.data.origin, parsed.data.destination);
  res.json(route);
}
