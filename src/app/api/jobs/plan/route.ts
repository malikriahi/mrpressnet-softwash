import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import nodemailer from "nodemailer";

export async function POST(req: Request){

  try{

    const data = await req.json();

    const job = await prisma.job.update({

      where:{ id:data.jobId },

      data:{
        scheduledDate:new Date(data.scheduledDate),
        startTime:data.startTime,
        endTime:data.endTime,
        technicienId:data.technicienId,
        status:"planifié"
      },

      include:{
        client:true,
        estimate:true
      }

    });

    const transporter = nodemailer.createTransport({

      service:"gmail",

      auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
      }

    });

    await transporter.sendMail({

      from:process.env.EMAIL_USER,

      to:job.client.email,

      subject:"Votre service est planifié",

      html:`

      <h2>MR.NET-PRESS</h2>

      <p>Bonjour ${job.client.name}</p>

      <p>Votre service est maintenant planifié.</p>

      <p><b>Date :</b> ${data.scheduledDate}</p>

      <p><b>Heure :</b> ${data.startTime} - ${data.endTime}</p>

      <p>Merci.</p>

      `

    });

    return NextResponse.json({ success:true });

  }catch(error){

    console.error("PLAN JOB ERROR:",error);

    return NextResponse.json(
      { error:"Erreur planification job" },
      { status:500 }
    );

  }

}
