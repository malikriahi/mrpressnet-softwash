import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const today = new Date();
    const start = new Date();
    start.setDate(today.getDate() - 6);

    const devis = await prisma.devis.findMany({
      where: { createdAt: { gte: start } },
    });

    const jobs = await prisma.job.findMany({
      where: { createdAt: { gte: start } },
    });

    const dataMap: any = {};

    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      dataMap[key] = { date: key, devis: 0, jobs: 0 };
    }

    devis.forEach((d) => {
      const key = d.createdAt.toISOString().slice(0, 10);
      if (dataMap[key]) dataMap[key].devis++;
    });

    jobs.forEach((j) => {
      const key = j.createdAt.toISOString().slice(0, 10);
      if (dataMap[key]) dataMap[key].jobs++;
    });

    return NextResponse.json({
      chartData: Object.values(dataMap).reverse(),
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erreur dashboard" },
      { status: 500 }
    );
  }
}
