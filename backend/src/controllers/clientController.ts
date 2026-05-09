import type { Request, Response } from "express";
import { ApiError, requiredParam } from "../http.js";
import { prisma } from "../prisma.js";
import { createClientSchema } from "../validation.js";

export async function listCommerceClients(req: Request, res: Response) {
  const commerceId = requiredParam(req, "commerceId");
  const clients = await prisma.client.findMany({
    where: { commerceId },
    orderBy: { createdAt: "desc" }
  });

  res.json(clients);
}

export async function createCommerceClient(req: Request, res: Response) {
  const commerceId = requiredParam(req, "commerceId");
  const commerce = await prisma.commerce.findUnique({
    where: { id: commerceId }
  });

  if (!commerce) {
    throw new ApiError(404, "Commerce not found");
  }

  const data = createClientSchema.parse(req.body);
  const client = await prisma.client.create({
    data: {
      commerceId,
      fullName: data.fullName,
      phone: data.phone,
      email: data.email,
      points: data.points ?? 0,
      visitsCount: data.visitsCount ?? 0
    }
  });

  res.status(201).json(client);
}

export async function getClient(req: Request, res: Response) {
  const clientId = requiredParam(req, "id");
  const client = await prisma.client.findUnique({
    where: { id: clientId },
    include: {
      visits: { orderBy: { createdAt: "desc" }, take: 5 },
      redemptions: {
        include: { reward: true },
        orderBy: { createdAt: "desc" },
        take: 5
      }
    }
  });

  if (!client) {
    throw new ApiError(404, "Client not found");
  }

  res.json(client);
}
