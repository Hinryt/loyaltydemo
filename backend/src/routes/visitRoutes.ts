import { Router } from "express";
import { createClientVisit } from "../controllers/visitController.js";
import { asyncHandler } from "../http.js";

export const visitRoutes = Router();

visitRoutes.post("/clients/:clientId/visits", asyncHandler(createClientVisit));

