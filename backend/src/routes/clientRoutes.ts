import { Router } from "express";
import {
  createCommerceClient,
  getClient,
  listCommerceClients
} from "../controllers/clientController.js";
import { asyncHandler } from "../http.js";

export const clientRoutes = Router();

clientRoutes.get("/commerces/:commerceId/clients", asyncHandler(listCommerceClients));
clientRoutes.post("/commerces/:commerceId/clients", asyncHandler(createCommerceClient));
clientRoutes.get("/clients/:id", asyncHandler(getClient));

