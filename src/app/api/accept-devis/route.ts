import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { id } = await req.json();

    const devisId = Number(id);

    const devis = await prisma.devis.findUnique({
      where: { id: devisId },
    });

    if (!devis) {
      return NextResponse.json(
        { error: "Devis introuvable" },
        { status: 404 }
      );
    }

    // Si déjà accepté, on ne recrée pas
    if (devis.status === "accepté") {
      return NextResponse.json({ success: true });
    }

    // Mise à jour du devis
    await prisma.devis.update({
      where: { id: devisId },
      data: {
        status: "accepté",
        acceptedAt: new Date(),
        acceptedIp:
          req.headers.get("x-forwarded-for") || "local",
        conditionsVersion: "v1.0",
      },
    });

    // Création automatique du job
    await prisma.job.create({
      data: {
        devisId: devisId,
      },
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erreur acceptation" },
      { status: 500 }
    );
  }
}
