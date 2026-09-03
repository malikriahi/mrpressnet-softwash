"use client";

import { useEffect, useState } from "react";

type EstimateItem = {
id: number;
description: string;
quantity: number;
unitPrice: number;
total: number;
};

type Estimate = {
id: number;
estimateNumber: string;
status: string;
subtotal: number;
tps: number;
tvq: number;
total: number;
client: {
name: string;
email: string;
};
items: EstimateItem[];
};

export default function EstimatesPage() {

const [estimates, setEstimates] = useState<Estimate[]>([]);
const [loading, setLoading] = useState(true);

async function load() {

try {

  const res = await fetch("/api/estimates");
  const data = await res.json();

  if (Array.isArray(data)) {
    setEstimates(data);
  }

} catch (error) {

  console.error("LOAD ESTIMATES ERROR:", error);

}

setLoading(false);

}

async function sendEstimate(id: number) {

  await fetch("/api/estimates/send-email", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      estimateId: id
    })

  });

  alert("Estimation envoyée au client");

}

async function acceptEstimate(id: number) {

await fetch("/api/estimates/accept", {

  method: "POST",

  headers: {
    "Content-Type": "application/json"
  },

  body: JSON.stringify({
    estimateId: id
  })

});

load();

}

useEffect(() => {
load();
}, []);

if (loading) {
return <div className="p-10">Chargement...</div>;
}

return (

<div className="p-10 space-y-6">

  <h1 className="text-3xl font-bold">
    Estimates
  </h1>

  {estimates.length === 0 && (
    <p className="text-gray-500">
      Aucune estimation.
    </p>
  )}

  {estimates.map((e) => (

    <div
      key={e.id}
      className="bg-white shadow rounded-xl p-6 border space-y-4"
    >

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-xl font-semibold">
            {e.estimateNumber}
          </h2>

          <p className="text-sm text-gray-500">
            {e.client.name} • {e.client.email}
          </p>

        </div>

        <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-800 text-sm">
          {e.status}
        </span>

      </div>

      <div className="space-y-2">

        {e.items.map((item) => (

          <div
            key={item.id}
            className="flex justify-between text-sm"
          >

            <div>
              {item.description}
            </div>

            <div>
              {item.quantity} × {"$" + item.unitPrice.toFixed(2)}
            </div>

            <div>
              {"$" + item.total.toFixed(2)}
            </div>

          </div>

        ))}

      </div>

      <div className="border-t pt-4 space-y-1 text-sm">

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{"$" + e.subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>TPS</span>
          <span>{"$" + e.tps.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>TVQ</span>
          <span>{"$" + e.tvq.toFixed(2)}</span>
        </div>

        <div className="flex justify-between font-semibold text-base">

          <span>Total</span>

          <span>{"$" + e.total.toFixed(2)}</span>

        </div>

      </div>

      <div className="flex gap-3 pt-4">

        {e.status !== "accepté" && (

          <button
            onClick={() => acceptEstimate(e.id)}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Accepter & créer Job
          </button>

        )}

<button
  onClick={() => sendEstimate(e.id)}
  className="bg-blue-600 text-white px-4 py-2 rounded"
>
Envoyer au client
</button>



        <a
          href={"/api/estimates/pdf/" + e.id}
          target="_blank"
          className="bg-gray-800 text-white px-4 py-2 rounded"
        >
          PDF
        </a>

      </div>

    </div>

  ))}

</div>

);

}
