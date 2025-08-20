import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with Embracing Micro-Communities: The Power of Niche ...", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
