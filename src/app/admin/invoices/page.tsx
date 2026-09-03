"use client";

import { useEffect, useState } from "react";

type Invoice = {
id: number;
invoiceNumber: string;
total: number;
status: string;
client: {
name: string;
email: string;
};
};

export default function InvoicesPage(){

const [invoices,setInvoices] = useState<Invoice[]>([]);
const [loading,setLoading] = useState(true);

async function load(){

const res = await fetch("/api/invoices",{
  cache:"no-store"
});

const data = await res.json();

setInvoices(data);

setLoading(false);

}

async function sendInvoice(id:number){

await fetch("/api/invoices/send-email",{

  method:"POST",

  headers:{
    "Content-Type":"application/json"
  },

  body:JSON.stringify({
    invoiceId:id
  })

});

alert("Facture envoyée");

}

useEffect(()=>{
load();
},[]);

if(loading){
return <div className="p-10">Chargement...</div>;
}

return(

<div className="p-10 space-y-6">

  <h1 className="text-3xl font-bold">
    Factures
  </h1>

  {invoices.length === 0 && (
    <p>Aucune facture.</p>
  )}

  {invoices.map(inv=>(

    <div
      key={inv.id}
      className="bg-white border p-6 rounded shadow space-y-3"
    >

      <div className="font-semibold">
        {inv.invoiceNumber}
      </div>

      <div>
        Client : {inv.client.name}
      </div>

      <div>
        Total : ${inv.total.toFixed(2)}
      </div>

      <div>
        Status : {inv.status}
      </div>

      <div className="flex gap-3">

        <a
          href={"/api/invoices/pdf/" + inv.id}
          target="_blank"
          className="bg-gray-800 text-white px-4 py-2 rounded"
        >
          PDF
        </a>

        <button
          onClick={()=>sendInvoice(inv.id)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Envoyer
        </button>

      </div>

    </div>

  ))}

</div>

);

}
