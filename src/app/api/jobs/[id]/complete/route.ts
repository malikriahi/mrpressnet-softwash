import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request, { params }: any) {

  const job = await prisma.job.update({
    where: { id: params.id },
    data: { status: "completed" },
    include: { estimate: true }
  });

  const invoice = await prisma.invoice.create({
    data: {
      jobId: job.id,
      clientId: job.clientId,
      total: job.estimate.total,
      status: "unpaid"
    }
  });

  return NextResponse.json({ job, invoice });
}
