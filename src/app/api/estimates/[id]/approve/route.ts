import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request, { params }: any) {

  const estimate = await prisma.estimate.update({
    where: { id: params.id },
    data: { status: "approved" }
  });

  const job = await prisma.job.create({
    data: {
      estimateId: estimate.id,
      clientId: estimate.clientId,
      status: "scheduled"
    }
  });

  return NextResponse.json({ estimate, job });
}
