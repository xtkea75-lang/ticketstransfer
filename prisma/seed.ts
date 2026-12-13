import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const types = [
    { name: "VIP", amount: 5000 },
    { name: "Regular", amount: 2000 },
    { name: "Child", amount: 1000 },
  ];
  for (const t of types) {
    await prisma.ticketType.upsert({
      where: { name: t.name },
      update: {},
      create: t,
    });
  }
  console.log("✅ Seed complete");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
