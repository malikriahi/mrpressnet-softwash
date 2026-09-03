import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import nodemailer from "nodemailer";

export async function POST(req: Request){

try{

const data = await req.json();

const job = await prisma.job.update({

  where:{
    id:Number(data.jobId)
  },

  data:{
    scheduledDate:new Date(data.scheduledDate)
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

  subject:"Modification de votre rendez-vous",

  html:`

  <h2>MR.NET-PRESS</h2>

  <p>Bonjour ${job.client.name},</p>

  <p>Votre rendez-vous a été modifié.</p>

  <p>
  <b>Nouvelle date :</b> ${job.scheduledDate.toISOString().split("T")[0]}
  </p>

  <p>
  <b>Heure :</b> ${job.startTime} - ${job.endTime}
  </p>

  <p>Merci.</p>

  `

});

return NextResponse.json({success:true});

}catch(error){

console.error("MOVE JOB ERROR:",error);

return NextResponse.json(
  {error:"Erreur déplacement job"},
  {status:500}
);

}

}
