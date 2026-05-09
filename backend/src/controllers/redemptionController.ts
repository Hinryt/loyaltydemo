import type { Request, Response } from "express";
import { requiredParam } from "../http.js";
import { redeemReward } from "../services/loyaltyService.js";

export async function redeemClientReward(req: Request, res: Response) {
  const clientId = requiredParam(req, "clientId");
  const rewardId = requiredParam(req, "rewardId");
  const result = await redeemReward(clientId, rewardId);

  res.status(201).json(result);
}
