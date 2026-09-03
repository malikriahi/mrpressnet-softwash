import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {

try {

const data = await req.json();

const estimate = await prisma.estimate.findUnique({
  where: { id: data.estimateId }
});

if (!estimate) {

  return NextResponse.json(
    { error: "Estimation introuvable" },
    { status: 404 }
  );

}

// 🔒 empêcher double approbation
if (estimate.status !== "sent") {

  return NextResponse.json(
    { error: "Estimation déjà traitée" },
    { status: 400 }
  );

}

const updated = await prisma.estimate.update({

  where: { id: data.estimateId },

  data: {
    status: "approved",
    signature: data.signature
  }

});

// 🔒 vérifier si job existe déjà
const existingJob = await prisma.job.findFirst({
  where: {
    estimateId: updated.id
  }
});

if (!existingJob) {

  await prisma.job.create({

    data: {
      clientId: updated.clientId,
      estimateId: updated.id,
      status: "Non_Planifié"
    }

  });

}

return NextResponse.json({ success: true });

} catch (error) {

console.error("ACCEPT ERROR:", error);

return NextResponse.json(
  { error: "Erreur accept estimate" },
  { status: 500 }
);

}

}
