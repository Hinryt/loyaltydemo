import type { Request, Response } from "express";
import { requiredParam } from "../http.js";
import { getInactiveClients } from "../services/loyaltyService.js";
import { inactiveDaysSchema } from "../validation.js";

export async function listInactiveClientAlerts(req: Request, res: Response) {
  const commerceId = requiredParam(req, "commerceId");
  const days = inactiveDaysSchema.parse(req.query.days ?? 30);
  const alerts = await getInactiveClients(commerceId, days);

  res.json({ days, alerts });
}
