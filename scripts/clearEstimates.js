const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function clear() {

  try {

    await prisma.invoice.deleteMany();
    await prisma.job.deleteMany();
    await prisma.estimateItem.deleteMany();
    await prisma.estimate.deleteMany();

    console.log("Estimates supprimées avec succès");

  } catch (error) {

    console.error(error);

  } finally {

    await prisma.$disconnect();

  }

}

clear();
