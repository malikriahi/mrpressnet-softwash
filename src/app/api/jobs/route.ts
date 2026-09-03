import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(){

try{

const jobs = await prisma.job.findMany({

  include:{
    client:true,
    estimate:true
  },

  orderBy:{
    createdAt:"desc"
  }

});

return NextResponse.json(jobs);

}catch(error){

console.error("GET JOBS ERROR:",error);

return NextResponse.json(
  {error:"Erreur récupération jobs"},
  {status:500}
);

}

}
