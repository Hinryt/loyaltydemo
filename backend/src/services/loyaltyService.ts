import { prisma } from "../prisma.js";
import { ApiError } from "../http.js";

export async function registerVisit(
  clientId: string,
  input: { amount?: number; pointsEarned: number }
) {
  return prisma.$transaction(async (tx) => {
    const client = await tx.client.findUnique({ where: { id: clientId } });

    if (!client) {
      throw new ApiError(404, "Client not found");
    }

    const visit = await tx.visit.create({
      data: {
        clientId,
        commerceId: client.commerceId,
        amount: input.amount,
        pointsEarned: input.pointsEarned
      }
    });

    const updatedClient = await tx.client.update({
      where: { id: clientId },
      data: {
        points: { increment: input.pointsEarned },
        visitsCount: { increment: 1 },
        lastVisitAt: visit.createdAt
      }
    });

    return { visit, client: updatedClient };
  });
}

export async function redeemReward(clientId: string, rewardId: string) {
  return prisma.$transaction(async (tx) => {
    const [client, reward] = await Promise.all([
      tx.client.findUnique({ where: { id: clientId } }),
      tx.reward.findUnique({ where: { id: rewardId } })
    ]);

    if (!client) {
      throw new ApiError(404, "Client not found");
    }

    if (!reward) {
      throw new ApiError(404, "Reward not found");
    }

    if (client.commerceId !== reward.commerceId) {
      throw new ApiError(400, "Reward does not belong to the same commerce");
    }

    if (!reward.isActive) {
      throw new ApiError(400, "Reward is not active");
    }

    if (client.points < reward.requiredPoints) {
      throw new ApiError(400, "Client does not have enough points");
    }

    const redemption = await tx.redemption.create({
      data: {
        clientId,
        rewardId,
        commerceId: client.commerceId,
        pointsUsed: reward.requiredPoints
      }
    });

    const updatedClient = await tx.client.update({
      where: { id: clientId },
      data: {
        points: { decrement: reward.requiredPoints }
      }
    });

    return { redemption, client: updatedClient, reward };
  });
}

export async function getInactiveClients(commerceId: string, days = 30) {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);

  const clients = await prisma.client.findMany({
    where: {
      commerceId,
      OR: [{ lastVisitAt: null }, { lastVisitAt: { lt: cutoff } }]
    },
    orderBy: [{ lastVisitAt: "asc" }, { createdAt: "asc" }]
  });

  return clients.map((client) => {
    const daysSinceLastVisit = client.lastVisitAt
      ? Math.floor((Date.now() - client.lastVisitAt.getTime()) / 86_400_000)
      : null;

    return {
      client,
      daysSinceLastVisit,
      message: client.lastVisitAt
        ? `${client.fullName} no visita desde hace ${daysSinceLastVisit} dias. Enviar promocion de regreso.`
        : `${client.fullName} todavia no registra visitas. Enviar promocion de bienvenida.`
    };
  });
}

export async function getDashboard(commerceId: string) {
  const commerce = await prisma.commerce.findUnique({ where: { id: commerceId } });

  if (!commerce) {
    throw new ApiError(404, "Commerce not found");
  }

  const inactiveClients = await getInactiveClients(commerceId, 30);
  const [totalClients, totalVisits, activeRewards] = await Promise.all([
    prisma.client.count({ where: { commerceId } }),
    prisma.visit.count({ where: { commerceId } }),
    prisma.reward.count({ where: { commerceId, isActive: true } })
  ]);

  return {
    commerce,
    totalClients,
    totalVisits,
    inactiveClients: inactiveClients.length,
    activeRewards
  };
}

