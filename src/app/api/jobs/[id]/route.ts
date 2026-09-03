import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
req:Request,
context:{params:Promise<{id:string}>}
){

const {id} = await context.params;

const job = await prisma.job.findUnique({

where:{id:Number(id)},

include:{
  client:true,
  estimate:true
}

});

return NextResponse.json(job);

}
