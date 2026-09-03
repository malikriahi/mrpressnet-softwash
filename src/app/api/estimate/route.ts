import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
try {


const estimates = await prisma.estimate.findMany({
  include: {
    client: true,
    job: true
  },
  orderBy: {
    createdAt: "desc"
  }
});

return NextResponse.json(estimates);


} catch (error) {


console.error("GET ESTIMATES ERROR:", error);

return NextResponse.json(
  { error: "Erreur récupération estimates" },
  { status: 500 }
);


}
}

export async function POST(req: Request) {
try {


const data = await req.json();

const estimate = await prisma.estimate.create({
  data: {
    clientId: data.clientId,
    total: data.total,
    status: "draft"
  }
});

return NextResponse.json(estimate);


} catch (error) {


console.error("CREATE ESTIMATE ERROR:", error);

return NextResponse.json(
  { error: "Erreur création estimate" },
  { status: 500 }
);


}
}
