import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const daysAgo = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};

async function main() {
  await prisma.redemption.deleteMany();
  await prisma.visit.deleteMany();
  await prisma.reward.deleteMany();
  await prisma.client.deleteMany();
  await prisma.commerce.deleteMany();

  const commerce = await prisma.commerce.create({
    data: {
      name: "Cafeteria Bruma",
      category: "Cafeteria",
      description:
        "Cafe de especialidad con recompensas digitales para clientes frecuentes.",
      logoUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
      primaryColor: "#0F766E"
    }
  });

  const [freeCoffee, discount, brunch] = await prisma.reward.createManyAndReturn({
    data: [
      {
        commerceId: commerce.id,
        title: "10 visitas = 1 cafe gratis",
        description: "Canjea un cafe de la casa al completar 10 visitas.",
        requiredPoints: 100,
        isActive: true
      },
      {
        commerceId: commerce.id,
        title: "20% de descuento",
        description: "Descuento para la proxima compra en mostrador.",
        requiredPoints: 150,
        isActive: true
      },
      {
        commerceId: commerce.id,
        title: "Brunch especial",
        description: "Beneficio historico no disponible actualmente.",
        requiredPoints: 250,
        isActive: false
      }
    ]
  });

  const clients = await prisma.client.createManyAndReturn({
    data: [
      {
        commerceId: commerce.id,
        fullName: "Juan Perez",
        phone: "+54 11 5555-0101",
        email: "juan@example.com",
        points: 80,
        visitsCount: 8,
        lastVisitAt: daysAgo(45)
      },
      {
        commerceId: commerce.id,
        fullName: "Sofia Martinez",
        phone: "+54 11 5555-0102",
        email: "sofia@example.com",
        points: 160,
        visitsCount: 14,
        lastVisitAt: daysAgo(2)
      },
      {
        commerceId: commerce.id,
        fullName: "Lucas Gomez",
        phone: "+54 11 5555-0103",
        points: 30,
        visitsCount: 3,
        lastVisitAt: daysAgo(12)
      },
      {
        commerceId: commerce.id,
        fullName: "Camila Torres",
        phone: "+54 11 5555-0104",
        email: "camila@example.com",
        points: 120,
        visitsCount: 11,
        lastVisitAt: daysAgo(61)
      },
      {
        commerceId: commerce.id,
        fullName: "Mateo Silva",
        phone: "+54 11 5555-0105",
        points: 0,
        visitsCount: 0,
        lastVisitAt: null
      }
    ]
  });

  const visits = clients.flatMap((client) => {
    const visitCount = Math.min(client.visitsCount, 4);
    return Array.from({ length: visitCount }).map((_, index) => ({
      commerceId: commerce.id,
      clientId: client.id,
      amount: 2500 + index * 450,
      pointsEarned: 10,
      createdAt: daysAgo(index * 7 + 1)
    }));
  });

  await prisma.visit.createMany({ data: visits });

  await prisma.redemption.create({
    data: {
      commerceId: commerce.id,
      clientId: clients[1].id,
      rewardId: freeCoffee.id,
      pointsUsed: freeCoffee.requiredPoints,
      createdAt: daysAgo(5)
    }
  });

  console.log("Seed completed", {
    commerce: commerce.name,
    clients: clients.length,
    rewards: [freeCoffee, discount, brunch].length,
    visits: visits.length
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

