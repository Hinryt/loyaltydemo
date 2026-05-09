import type { Request, Response } from "express";
import { ApiError, requiredParam } from "../http.js";
import { prisma } from "../prisma.js";
import { createCommerceSchema } from "../validation.js";

export async function listCommerces(_req: Request, res: Response) {
  const commerces = await prisma.commerce.findMany({
    orderBy: { createdAt: "desc" }
  });

  res.json(commerces);
}

export async function createCommerce(req: Request, res: Response) {
  const data = createCommerceSchema.parse(req.body);
  const commerce = await prisma.commerce.create({ data });

  res.status(201).json(commerce);
}

export async function getCommerce(req: Request, res: Response) {
  const commerceId = requiredParam(req, "id");
  const commerce = await prisma.commerce.findUnique({
    where: { id: commerceId }
  });

  if (!commerce) {
    throw new ApiError(404, "Commerce not found");
  }

  res.json(commerce);
}
