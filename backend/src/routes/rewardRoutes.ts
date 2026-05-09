import { Router } from "express";
import {
  createCommerceReward,
  listCommerceRewards
} from "../controllers/rewardController.js";
import { asyncHandler } from "../http.js";

export const rewardRoutes = Router();

rewardRoutes.get("/commerces/:commerceId/rewards", asyncHandler(listCommerceRewards));
rewardRoutes.post("/commerces/:commerceId/rewards", asyncHandler(createCommerceReward));

