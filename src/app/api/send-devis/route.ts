import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { devisId } = await req.json();

    const devis = await prisma.devis.findUnique({
      where: { id: Number(devisId) },
    });

    if (!devis) {
      return NextResponse.json(
        { error: "Devis introuvable" },
        { status: 404 }
      );
    }

    // 🔐 Configuration SMTP
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    console.log("Tentative envoi email à:", devis.email);

    await transporter.sendMail({
      from: `"MR.NET-PRESS" <${process.env.SMTP_USER}>`,
      to: devis.email,
      subject: "Votre devis MR.NET-PRESS",
      html: `
        <h2>Bonjour ${devis.name},</h2>
        <p>Voici votre devis pour nettoyage extérieur.</p>
        <p><strong>Adresse :</strong> ${devis.address}</p>
        <p><strong>Surfaces :</strong> ${devis.surfaces.join(", ")}</p>
        <p>Merci de nous confirmer votre acceptation.</p>
      `,
    });

    await prisma.devis.update({
      where: { id: devis.id },
      data: { status: "envoye" },
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("EMAIL ERROR:", error);
    return NextResponse.json(
      { error: "Erreur envoi email" },
      { status: 500 }
    );
  }
}
