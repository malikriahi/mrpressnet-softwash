import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {

try {

const estimates = await prisma.estimate.findMany({
  include: {
    client: true,
    items: true,
    job: true
  },
  orderBy: {
    createdAt: "desc"
  }
});

return NextResponse.json(estimates);

} catch (error) {

console.error(error);

return NextResponse.json(
  { error: "Erreur récupération estimates" },
  { status: 500 }
);

}

}

export async function POST(req: Request) {

try {

const data = await req.json();

if (!data.items || data.items.length === 0) {
  return NextResponse.json(
    { error: "Aucun item fourni" },
    { status: 400 }
  );
}

const items = data.items.map((item:any)=>{

  const quantity = Number(item.quantity || 0);
  const unitPrice = Number(item.unitPrice || 0);

  const total = quantity * unitPrice;

  return {
    description: item.description || "",
    quantity,
    unitPrice,
    total
  };

});

const subtotal = items.reduce((sum:number,item:any)=> sum + item.total, 0);

const tps = subtotal * 0.05;
const tvq = subtotal * 0.09975;

const total = subtotal + tps + tvq;

const year = new Date().getFullYear();

const count = await prisma.estimate.count();

const number = String(count + 1).padStart(3,"0");

const estimateNumber = "EST-" + year + "-" + number;

const estimate = await prisma.estimate.create({

  data:{

    estimateNumber,

    clientId: Number(data.clientId),

    requestId: data.requestId ? Number(data.requestId) : null,

    subtotal,
    tps,
    tvq,
    total,

    items:{
      create: items
    }

  },

  include:{
    items:true
  }

});

return NextResponse.json(estimate);

} catch (error) {

console.error("CREATE ESTIMATE ERROR:", error);

return NextResponse.json(
  { error:"Erreur création estimate" },
  { status:500 }
);

}

}
