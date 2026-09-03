"use client";

import { use, useEffect, useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";

export default function ApproveEstimate({
params,
}: {
params: Promise<{ id: string }>;
}) {

const { id } = use(params);

const [estimate, setEstimate] = useState<any>(null);
const [status, setStatus] = useState("");

const sigRef = useRef<any>(null);

useEffect(() => {

async function load() {

  const res = await fetch("/api/estimates", {
    cache: "no-store"
  });

  const data = await res.json();

  const found = data.find((e: any) => e.id === Number(id));

  setEstimate(found);

}

load();

}, [id]);

async function approve() {

if (!sigRef.current || sigRef.current.isEmpty()) {
  alert("Veuillez signer avant d'accepter l'estimation.");
  return;
}

const signature = sigRef.current
  .getTrimmedCanvas()
  .toDataURL("image/png");

const res = await fetch("/api/estimates/accept", {

  method: "POST",

  headers: {
    "Content-Type": "application/json",
  },

  body: JSON.stringify({
    estimateId: Number(id),
    signature
  }),

});

if (res.ok) {
  setStatus("approved");
}

}

async function reject() {

const res = await fetch("/api/estimates/reject", {

  method: "POST",

  headers: {
    "Content-Type": "application/json",
  },

  body: JSON.stringify({
    estimateId: Number(id)
  }),

});

if (res.ok) {
  setStatus("rejected");
}

}

if (!estimate) {
return <div className="p-10">Chargement...</div>;
}

// 🔒 estimation déjà approuvée
if (estimate.status === "approved") {
return ( <div className="p-20 text-center"> <h1 className="text-3xl font-bold">
Cette estimation a déjà été approuvée </h1> <p>Merci. Nous allons planifier votre service.</p> </div>
);
}

// 🔒 estimation refusée
if (estimate.status === "rejected") {
return ( <div className="p-20 text-center"> <h1 className="text-3xl font-bold">
Cette estimation a été refusée </h1> <p>Merci pour votre réponse.</p> </div>
);
}

// message après action
if (status === "approved") {
return ( <div className="p-20 text-center"> <h1 className="text-3xl font-bold">
Estimation signée et approuvée </h1> <p>Merci ! Nous allons planifier votre service.</p> </div>
);
}

if (status === "rejected") {
return ( <div className="p-20 text-center"> <h1 className="text-3xl font-bold">
Estimation refusée </h1> <p>Merci pour votre réponse.</p> </div>
);
}

return (

<div className="p-10 max-w-xl mx-auto space-y-6">

  <h1 className="text-3xl font-bold">
    Estimate {estimate.estimateNumber}
  </h1>

  <div className="space-y-2">

    <p>Client : {estimate.client.name}</p>

    <p>Subtotal : ${estimate.subtotal}</p>

    <p>TPS : ${estimate.tps}</p>

    <p>TVQ : ${estimate.tvq}</p>

    <p className="text-xl font-semibold">
      Total : ${estimate.total}
    </p>

  </div>

  <div>

    <p className="mb-2">Signature :</p>

    <SignatureCanvas
      ref={sigRef}
      penColor="black"
      canvasProps={{
        width: 400,
        height: 200,
        className: "border",
      }}
    />

  </div>

  <div className="flex gap-4 pt-6">

    <button
      onClick={approve}
      className="bg-green-600 text-white px-6 py-2 rounded"
    >
      Signer et approuver
    </button>

    <button
      onClick={reject}
      className="bg-red-600 text-white px-6 py-2 rounded"
    >
      Refuser
    </button>

  </div>

</div>

);

}
