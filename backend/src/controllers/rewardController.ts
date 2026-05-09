import type { Request, Response } from "express";
import { ApiError, requiredParam } from "../http.js";
import { prisma } from "../prisma.js";
import { createRewardSchema } from "../validation.js";

export async function listCommerceRewards(req: Request, res: Response) {
  const commerceId = requiredParam(req, "commerceId");
  const rewards = await prisma.reward.findMany({
    where: { commerceId },
    orderBy: [{ isActive: "desc" }, { requiredPoints: "asc" }]
  });

  res.json(rewards);
}

export async function createCommerceReward(req: Request, res: Response) {
  const commerceId = requiredParam(req, "commerceId");
  const commerce = await prisma.commerce.findUnique({
    where: { id: commerceId }
  });

  if (!commerce) {
    throw new ApiError(404, "Commerce not found");
  }

  const data = createRewardSchema.parse(req.body);
  const reward = await prisma.reward.create({
    data: {
      commerceId,
      title: data.title,
      description: data.description,
      requiredPoints: data.requiredPoints,
      isActive: data.isActive ?? true
    }
  });

  res.status(201).json(reward);
}
