import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { devisId } = await req.json();

    const devis = await prisma.devis.findUnique({
      where: { id: Number(devisId) },
      include: { job: true },
    });

    if (!devis) {
      return NextResponse.json(
        { error: "Devis introuvable" },
        { status: 404 }
      );
    }

    if (devis.status !== "accepté") {
      return NextResponse.json(
        { error: "Devis non accepté" },
        { status: 400 }
      );
    }

    if (devis.job) {
      return NextResponse.json(
        { error: "Job déjà créé" },
        { status: 400 }
      );
    }

    const job = await prisma.job.create({
      data: {
        devisId: devis.id,
        status: "non_planifié",
      },
    });

    return NextResponse.json(job);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erreur création job" },
      { status: 500 }
    );
  }
}
