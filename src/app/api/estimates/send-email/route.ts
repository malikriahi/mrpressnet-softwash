import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {

try {

const data = await req.json();

const estimate = await prisma.estimate.findUnique({
  where: { id: data.estimateId },
  include: {
    client: true
  }
});

await prisma.estimate.update({
  where: { id: data.estimateId },
  data: {
    status: "sent"
  }
});


if (!estimate) {

  return NextResponse.json(
    { error: "Estimate introuvable" },
    { status: 404 }
  );

}

const transporter = nodemailer.createTransport({

  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }

});

const approveLink =
  process.env.NEXT_PUBLIC_URL +
  "/approve-estimate/" +
  estimate.id;

const pdfLink =
  process.env.NEXT_PUBLIC_URL +
  "/api/estimates/pdf/" +
  estimate.id;

await transporter.sendMail({

  from: process.env.EMAIL_USER,

  to: estimate.client.email,

  subject: "Votre estimation MR.NET-PRESS",

  html: `

    <h2>Votre estimation est prête</h2>

    <p>Bonjour ${estimate.client.name}</p>

    <p>Veuillez consulter votre estimation :</p>

    <p>
      <a href="${approveLink}">
        Voir et approuver l'estimation
      </a>
    </p>

    <p>
      Télécharger le devis PDF :
      <a href="${pdfLink}">
        Télécharger le PDF
      </a>
    </p>

  `

});

return NextResponse.json({ success: true });

} catch (error) {

console.error("SEND EMAIL ERROR:", error);

return NextResponse.json(
  { error: "Erreur envoi email" },
  { status: 500 }
);

}

}
