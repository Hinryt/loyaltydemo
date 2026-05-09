import type { Request, Response } from "express";
import { requiredParam } from "../http.js";
import { getDashboard } from "../services/loyaltyService.js";

export async function getCommerceDashboard(req: Request, res: Response) {
  const commerceId = requiredParam(req, "commerceId");
  const dashboard = await getDashboard(commerceId);

  res.json(dashboard);
}
