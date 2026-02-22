import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const jobs = await prisma.job.findMany({
      include: {
        devis: true,
        technicien: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const techniciens = await prisma.technicien.findMany();

    return NextResponse.json({
      jobs,
      techniciens,
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erreur planning" },
      { status: 500 }
    );
  }
}
