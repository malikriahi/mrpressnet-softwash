import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const techniciens = await prisma.technicien.findMany();

  const jobs = await prisma.job.findMany({
    include: {
      devis: true,
      technicien: true,
    },
  });

  return NextResponse.json({ techniciens, jobs });
}
