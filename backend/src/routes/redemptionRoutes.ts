import { Router } from "express";
import { redeemClientReward } from "../controllers/redemptionController.js";
import { asyncHandler } from "../http.js";

export const redemptionRoutes = Router();

redemptionRoutes.post(
  "/clients/:clientId/redeem/:rewardId",
  asyncHandler(redeemClientReward)
);

