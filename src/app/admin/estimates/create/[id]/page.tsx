"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { useParams } from "next/navigation";

export default function CreateEstimatePage() {

const router = useRouter();
const params = useParams();

const id = params.id;

const [request,setRequest] = useState<any>(null);

const [items,setItems] = useState<any[]>([
{
description:"",
quantity:0,
unitPrice:0
}
]);

function updateItem(index:number,field:string,value:any){

const updated = [...items];

updated[index][field] = value;

setItems(updated);

}

function addLine(){

setItems([
  ...items,
  {
    description:"",
    quantity:0,
    unitPrice:0
  }
]);

}

useEffect(()=>{

async function load(){

  const res = await fetch("/api/request");

  const data = await res.json();

  const r = data.find((req:any)=>req.id == id);

  setRequest(r);

}

load();

},[id]);

const subtotal = items.reduce((sum,item)=>{
return sum + (Number(item.quantity) * Number(item.unitPrice));
},0);

const tps = subtotal * 0.05;

const tvq = subtotal * 0.09975;

const total = subtotal + tps + tvq;

async function createEstimate(){

if(!request){
  alert("Request introuvable");
  return;
}

const formattedItems = items.map(i=>({
  description:i.description,
  quantity:Number(i.quantity),
  unitPrice:Number(i.unitPrice)
}));

await fetch("/api/estimates",{

  method:"POST",

  headers:{
    "Content-Type":"application/json"
  },

  body:JSON.stringify({

    clientId:request.client.id,
    requestId:Number(id),
    items:formattedItems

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

  <div className="space-y-4">

    {items.map((item,i)=>(

      <div key={i} className="grid grid-cols-4 gap-4">

        <input
          placeholder="Description"
          className="border p-2 rounded"
          value={item.description}
          onChange={(e)=>updateItem(i,"description",e.target.value)}
        />

        <input
          type="number"
          placeholder="Surface (ft²)"
          className="border p-2 rounded"
          value={item.quantity}
          onChange={(e)=>updateItem(i,"quantity",e.target.value)}
        />

        <input
          type="number"
          placeholder="Prix / ft²"
          className="border p-2 rounded"
          value={item.unitPrice}
          onChange={(e)=>updateItem(i,"unitPrice",e.target.value)}
        />

        <div className="flex items-center">
          ${(Number(item.quantity) * Number(item.unitPrice)).toFixed(2)}
        </div>

      </div>

    ))}

  </div>

  <button
    onClick={addLine}
    className="bg-blue-500 text-white px-4 py-2 rounded"
  >
    Ajouter ligne
  </button>

  <div className="border-t pt-4 space-y-2">

    <div className="flex justify-between">
      <span>Subtotal</span>
      <span>${subtotal.toFixed(2)}</span>
    </div>

    <div className="flex justify-between">
      <span>TPS</span>
      <span>${tps.toFixed(2)}</span>
    </div>

    <div className="flex justify-between">
      <span>TVQ</span>
      <span>${tvq.toFixed(2)}</span>
    </div>

    <div className="flex justify-between font-bold text-lg">
      <span>Total</span>
      <span>${total.toFixed(2)}</span>
    </div>

  </div>

  <button
    onClick={createEstimate}
    className="bg-green-600 text-white px-6 py-3 rounded"
  >
    Créer estimation
  </button>

</div>

);

}
