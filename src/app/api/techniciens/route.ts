import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const techniciens = await prisma.technicien.findMany({
      orderBy: { id: "desc" },
    });

    return NextResponse.json(techniciens);
  } catch (error) {
    console.error("GET techniciens error:", error);
    return NextResponse.json(
      { error: "Erreur récupération techniciens" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const technicien = await prisma.technicien.create({
      data: {
        name: data.name,
        email: data.email,
      },
    });

    return NextResponse.json(technicien);
  } catch (error) {
    console.error("POST technicien error:", error);
    return NextResponse.json(
      { error: "Erreur création technicien" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();

    await prisma.technicien.delete({
      where: { id: Number(id) },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE technicien error:", error);
    return NextResponse.json(
      { error: "Erreur suppression technicien" },
      { status: 500 }
    );
  }
}
