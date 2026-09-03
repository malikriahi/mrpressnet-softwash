import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const { jobId, technicienId } =
      await request.json();

    const job = await prisma.job.update({
      where: {
        id: Number(jobId),
      },
      data: {
        technicienId: Number(technicienId),
      },
    });

    return NextResponse.json(job);

  } catch (error) {
    console.error("ASSIGN JOB ERROR:", error);

    return NextResponse.json(
      { error: "Erreur assign job" },
      { status: 500 }
    );
  }
}
