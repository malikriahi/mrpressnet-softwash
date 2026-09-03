import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req:Request){

  try{

    const data = await req.json();

    const job = await prisma.job.update({

      where:{ id:data.jobId },

      data:{ status:"terminé" },

      include:{
        estimate:true,
        client:true
      }

    });

    // vérifier si une facture existe déjà
    const existingInvoice = await prisma.invoice.findUnique({
      where:{ jobId: job.id }
    });

    if(existingInvoice){
      return NextResponse.json({
        success:true,
        message:"Facture déjà créée"
      });
    }

    const year = new Date().getFullYear();

    const count = await prisma.invoice.count();

    const number = String(count + 1).padStart(3,"0");

    const invoiceNumber = "INV-" + year + "-" + number;

    await prisma.invoice.create({

      data:{

        invoiceNumber,

        clientId:job.clientId,

        jobId:job.id,

        subtotal:job.estimate.subtotal,

        tps:job.estimate.tps,

        tvq:job.estimate.tvq,

        total:job.estimate.total,

        status:"unpaid"

      }

    });

    return NextResponse.json({ success:true });

  }catch(error){

    console.error("FINISH JOB ERROR:",error);

    return NextResponse.json(
      { error:"Erreur finish job" },
      { status:500 }
    );

  }

}
