import { Router } from "express";
import { listInactiveClientAlerts } from "../controllers/alertController.js";
import { asyncHandler } from "../http.js";

export const alertRoutes = Router();

alertRoutes.get(
  "/commerces/:commerceId/alerts/inactive-clients",
  asyncHandler(listInactiveClientAlerts)
);

