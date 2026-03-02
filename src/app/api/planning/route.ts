import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const jobs = await prisma.job.findMany({
    include: {
      devis: true,
      technicien: true,
    },
  });

  const events = jobs.map((job) => ({
    id: job.id.toString(),
    title: `${job.devis.name} ${
      job.technicien ? `(${job.technicien.name})` : "(Non assigné)"
    }`,
    start: job.scheduledDate,
    allDay: true,
  }));

  return NextResponse.json(events);
}




