import type { Request, Response } from "express";
import { requiredParam } from "../http.js";
import { registerVisit } from "../services/loyaltyService.js";
import { registerVisitSchema } from "../validation.js";

export async function createClientVisit(req: Request, res: Response) {
  const clientId = requiredParam(req, "clientId");
  const input = registerVisitSchema.parse(req.body ?? {});
  const result = await registerVisit(clientId, input);

  res.status(201).json(result);
}
