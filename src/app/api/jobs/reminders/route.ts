import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import nodemailer from "nodemailer";

export async function GET(){

try{

const now = new Date();

const jobs = await prisma.job.findMany({

  where:{
    status:"planifié"
  },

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

for(const job of jobs){

  if(!job.scheduledDate || !job.startTime) continue;

  const jobDate = new Date(job.scheduledDate);

  const [h,m] = job.startTime.split(":");

  jobDate.setHours(Number(h));
  jobDate.setMinutes(Number(m));

  const diff = jobDate.getTime() - now.getTime();

  const hours = diff / (1000*60*60);

  // rappel 24h
  if(hours <= 24 && hours > 23 && !job.reminder24Sent){

    await transporter.sendMail({

      from:process.env.EMAIL_USER,
      to:job.client.email,

      subject:"Rappel de votre rendez-vous demain",

      html:`

      <h2>MR.NET-PRESS</h2>

      <p>Bonjour ${job.client.name}</p>

      <p>Petit rappel :</p>

      <p>Votre service est prévu demain.</p>

      <p>Date : ${job.scheduledDate.toISOString().split("T")[0]}</p>

      <p>Heure : ${job.startTime}</p>

      `

    });

    await prisma.job.update({
      where:{id:job.id},
      data:{reminder24Sent:true}
    });

  }

  // rappel 1h
  if(hours <= 1 && hours > 0.9 && !job.reminder1hSent){

    await transporter.sendMail({

      from:process.env.EMAIL_USER,
      to:job.client.email,

      subject:"Votre service commence bientôt",

      html:`

      <h2>MR.NET-PRESS</h2>

      <p>Bonjour ${job.client.name}</p>

      <p>Notre équipe arrive bientôt.</p>

      <p>Heure prévue : ${job.startTime}</p>

      `

    });

    await prisma.job.update({
      where:{id:job.id},
      data:{reminder1hSent:true}
    });

  }

}

return NextResponse.json({success:true});

}catch(error){

console.error("REMINDER ERROR:",error);

return NextResponse.json(
  {error:"Erreur reminder"},
  {status:500}
);

}

}

