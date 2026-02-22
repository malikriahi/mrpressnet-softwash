import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/* =========================
   GET - Récupérer tous les jobs
========================= */
export async function GET() {
  try {
    const jobs = await prisma.job.findMany({
      include: {
        devis: true,
        technicien: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(jobs);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erreur récupération jobs" },
      { status: 500 }
    );
  }
}

/* =========================
   PATCH - Mise à jour job
========================= */
export async function PATCH(req: Request) {
  try {
    const { id, status, scheduledDate, scheduledTime, technicienId } =
      await req.json();

    const updatedJob = await prisma.job.update({
      where: { id: Number(id) },
      data: {
        status: status ?? undefined,
        scheduledDate: scheduledDate
          ? new Date(scheduledDate)
          : undefined,
        scheduledTime: scheduledTime ?? undefined,
        technicienId:
          technicienId !== undefined
            ? Number(technicienId)
            : undefined,
      },
    });

    return NextResponse.json(updatedJob);
  }

 catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erreur mise à jour job" },
      { status: 500 }
    );

if (technicienId !== undefined)
  job.technicienId = technicienId;


  }
}
