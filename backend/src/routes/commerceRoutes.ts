import { Router } from "express";
import {
  createCommerce,
  getCommerce,
  listCommerces
} from "../controllers/commerceController.js";
import { asyncHandler } from "../http.js";

export const commerceRoutes = Router();

commerceRoutes.get("/", asyncHandler(listCommerces));
commerceRoutes.post("/", asyncHandler(createCommerce));
commerceRoutes.get("/:id", asyncHandler(getCommerce));

