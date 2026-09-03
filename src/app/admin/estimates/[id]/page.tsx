"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function CreateEstimatePage() {

const params = useParams();
const router = useRouter();

const requestId = params.id;

const [request, setRequest] = useState<any>(null);
const [prices, setPrices] = useState<any>({});

useEffect(() => {

async function load() {

  const res = await fetch("/api/request");
  const data = await res.json();

  const r = data.find((req:any) => req.id == requestId);

  setRequest(r);

}

load();

}, [requestId]);

function updatePrice(surface:string,value:string){

setPrices({
  ...prices,
  [surface]:value
});

}

async function createEstimate(){

const items = request.surfaces.map((surface:string)=>{

  const price = Number(prices[surface] || 0);

  return{
    description:surface,
    quantity:1,
    unitPrice:price
  }

});

await fetch("/api/estimates",{

  method:"POST",

  headers:{
    "Content-Type":"application/json"
  },

  body:JSON.stringify({

    clientId:request.client.id,
    requestId:request.id,
    items

  })

});

router.push("/admin/estimates");

}

if(!request){
return <div className="p-10">Chargement...</div>;
}

return(

<div className="p-10 space-y-6">

  <h1 className="text-3xl font-bold">
    Créer estimation
  </h1>

  <div className="space-y-2">

    {request.surfaces.map((surface:string,i:number)=>(

      <div key={i} className="flex gap-4 items-center">

        <div className="w-48">
          {surface}
        </div>

        <input
          type="number"
          placeholder="Prix"
          className="border p-2 rounded"
          onChange={(e)=>updatePrice(surface,e.target.value)}
        />

      </div>

    ))}

  </div>

  <button
    onClick={createEstimate}
    className="bg-green-600 text-white px-6 py-2 rounded"
  >
    Créer estimation
  </button>

</div>

);

}
