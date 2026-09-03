import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const requestData = await prisma.request.findUnique({
      where: { id: Number(params.id) },
      include: { client: true },
    });

    if (!requestData) {
      return NextResponse.json(
        { error: "Request introuvable" },
        { status: 404 }
      );
    }

    return NextResponse.json(requestData);
  } catch (error) {
    console.error("GET REQUEST BY ID ERROR:", error);
    return NextResponse.json(
      { error: "Erreur récupération request" },
      { status: 500 }
    );
  }
}
