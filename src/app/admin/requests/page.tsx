"use client";

import { useEffect, useState } from "react";

type Request = {
id: number;
surfaces: string[];
description?: string;
client: {
id: number;
name: string;
email: string;
};
};

export default function RequestsPage() {

const [requests, setRequests] = useState<Request[]>([]);
const [loading, setLoading] = useState(true);

async function load() {

try {

  const res = await fetch("/api/request", {
    cache: "no-store"
  });

  const data = await res.json();

  console.log("REQUESTS RECEIVED:", data);

  if (Array.isArray(data)) {
    setRequests(data);
  } else {
    setRequests([]);
  }

} catch (error) {

  console.error("LOAD REQUEST ERROR:", error);

}

setLoading(false);

}

useEffect(() => {

  load();

  const interval = setInterval(() => {
    load();
  }, 3000);

  return () => clearInterval(interval);

}, []);
if (loading) {
return <div className="p-10">Chargement...</div>;
}

return (

<div className="p-10 space-y-6">

  <h1 className="text-3xl font-bold">
    Requests
  </h1>

  {requests.length === 0 && (
    <p className="text-gray-500">
      Aucune request.
    </p>
  )}

  {requests.map((r) => (

    <div
      key={r.id}
      className="bg-white shadow rounded-xl p-6 border space-y-4"
    >

      <div>

        <h2 className="text-xl font-semibold">
          {r.client?.name}
        </h2>

        <p className="text-sm text-gray-500">
          {r.client?.email}
        </p>

      </div>

      {r.description && (
        <p>{r.description}</p>
      )}

      {r.surfaces && r.surfaces.length > 0 && (

        <div className="space-y-1">

          {r.surfaces.map((s, i) => (

            <div key={i} className="text-sm text-gray-700">
              {s}
            </div>

          ))}

        </div>

      )}

      {(!r.surfaces || r.surfaces.length === 0) && (
        <div className="text-sm text-gray-400">
          Aucune surface sélectionnée
        </div>
      )}

      <a
        href={`/admin/estimates/create/${r.id}`}
        className="bg-blue-600 text-white px-4 py-2 rounded inline-block"
      >
        Créer estimation
      </a>

    </div>

  ))}

</div>

);

}
