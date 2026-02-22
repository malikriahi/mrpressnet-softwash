import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const today = new Date().toISOString().slice(0, 10);

    const devisTotal = await prisma.devis.count();
    const devisEnAttente = await prisma.devis.count({
      where: { status: "nouveau" },
    });

    const jobsTotal = await prisma.job.count();
    const jobsPlanifies = await prisma.job.count({
      where: { status: "planifié" },
    });
    const jobsEnCours = await prisma.job.count({
      where: { status: "en_cours" },
    });
    const jobsTermines = await prisma.job.count({
      where: { status: "terminé" },
    });

    const jobsToday = await prisma.job.count({
      where: {
        scheduledDate: {
          gte: new Date(today),
          lt: new Date(
            new Date(today).getTime() + 86400000
          ),
        },
      },
    });

    const techniciens = await prisma.technicien.findMany({
      include: {
        jobs: true,
      },
    });

    const chargeTech = techniciens.map((t) => ({
      name: t.name,
      jobs: t.jobs.length,
    }));

    return NextResponse.json({
      devisTotal,
      devisEnAttente,
      jobsTotal,
      jobsPlanifies,
      jobsEnCours,
      jobsTermines,
      jobsToday,
      chargeTech,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erreur dashboard" },
      { status: 500 }
    );
  }
}

