import { prisma } from "../src/lib/prisma";

async function clear() {

  await prisma.invoice.deleteMany();
  await prisma.job.deleteMany();
  await prisma.estimateItem.deleteMany();
  await prisma.estimate.deleteMany();

  console.log("Estimates cleared");

}

clear();
