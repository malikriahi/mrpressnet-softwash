import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { prisma } from "@/lib/prisma";

export async function POST(req:Request){

  try{

    const data = await req.json();

    const invoice = await prisma.invoice.findUnique({

      where:{ id:data.invoiceId },

      include:{
        client:true
      }

    });

    const transporter = nodemailer.createTransport({

      service:"gmail",

      auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
      }

    });

    const pdfLink =
      process.env.NEXT_PUBLIC_URL +
      "/api/invoices/pdf/" +
      invoice.id;

    await transporter.sendMail({

      from:process.env.EMAIL_USER,

      to:invoice.client.email,

      subject:"Votre facture MR.NET-PRESS",

      html:`

      <h2>Facture ${invoice.invoiceNumber}</h2>

      <p>Bonjour ${invoice.client.name}</p>

      <p>Veuillez trouver votre facture :</p>

      <a href="${pdfLink}">
        Télécharger la facture PDF
      </a>

      `

    });

    return NextResponse.json({success:true});

  }catch(error){

    console.error(error);

    return NextResponse.json(
      {error:"Erreur envoi facture"},
      {status:500}
    );

  }

}
