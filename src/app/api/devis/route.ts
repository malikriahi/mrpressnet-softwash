import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/* =========================
   GET - Récupérer les devis
========================= */
export async function GET() {
  try {
    const devis = await prisma.devis.findMany({
      include: { job: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(devis);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erreur récupération devis" },
      { status: 500 }
    );
  }
}

/* =========================
   POST - Créer un devis
========================= */
export async function POST(request: Request) {
  try {
    const data = await request.json();

    const devis = await prisma.devis.create({
      data: {
        name: data.name,
        address: data.address,
        postalCode: data.postalCode,
        phone: data.phone,
        email: data.email,
        surfaces: data.surfaces || [],
        message: data.message,
      },
    });

    return NextResponse.json(devis);
  } catch (error) {
    console.error("POST DEVIS ERROR:", error);
    return NextResponse.json(
      { error: "Erreur création devis" },
      { status: 500 }
    );
  }
}

/* =========================
   PATCH - Mettre à jour devis / job
========================= */
export async function PATCH(request: Request) {
  try {
    const data = await request.json();
    const devisId = Number(data.id);

    // 1️⃣ Mise à jour du statut du devis
    if (data.devisStatus) {
      await prisma.devis.update({
        where: { id: devisId },
        data: {
          status: data.devisStatus,
          ...(data.devisStatus === "accepte" && {
            acceptedAt: new Date(),
          }),
        },
      });

      // 🔥 Création automatique du job si accepté
      if (data.devisStatus === "accepte") {
        const existingJob = await prisma.job.findUnique({
          where: { devisId: devisId },
        });

        if (!existingJob) {
          await prisma.job.create({
            data: {
              devisId: devisId,
              status: "non_planifié",
            },
          });
        }
      }
    }

    // 2️⃣ Mise à jour du job si existe
    const job = await prisma.job.findUnique({
      where: { devisId: devisId },
    });

    if (job) {
      await prisma.job.update({
        where: { devisId: devisId },
        data: {
          scheduledDate: data.scheduledDate
            ? new Date(data.scheduledDate)
            : job.scheduledDate,
          scheduledTime:
            data.scheduledTime ?? job.scheduledTime,
          status: data.status ?? job.status,
        },
      });
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erreur mise à jour" },
      { status: 500 }
    );
  }
}
