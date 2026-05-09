import { Router } from "express";
import { getCommerceDashboard } from "../controllers/dashboardController.js";
import { asyncHandler } from "../http.js";

export const dashboardRoutes = Router();

dashboardRoutes.get(
  "/commerces/:commerceId/dashboard",
  asyncHandler(getCommerceDashboard)
);

