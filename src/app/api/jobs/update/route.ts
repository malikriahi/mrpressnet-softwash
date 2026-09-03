import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const { jobId, status } = await request.json();

    const job = await prisma.job.update({
      where: { id: Number(jobId) },
      data: { status },
    });

    return NextResponse.json(job);

  } catch (error) {
    console.error("UPDATE JOB ERROR:", error);

    return NextResponse.json(
      { error: "Erreur update job" },
      { status: 500 }
    );
  }
}
