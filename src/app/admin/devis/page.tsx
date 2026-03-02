"use client";

import { useEffect, useState } from "react";

type Devis = {
  id: number;
  quoteNumber?: string;
  name: string;
  address: string;
  postalCode: string;
  phone?: string;
  email?: string;
  surfaces: string[];
  message?: string;
  status: string;
  subtotal?: number;
  tps?: number;
  tvq?: number;
  total?: number;
  createdAt: string;
};

export default function AdminDevisPage() {
  const [devis, setDevis] = useState<Devis[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    const res = await fetch("/api/devis");
    const data = await res.json();
    setDevis(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function calculerMontant(d: Devis, montant: number) {
    const tps = montant * 0.05;
    const tvq = montant * 0.09975;
    const total = montant + tps + tvq;

    await fetch("/api/devis", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: d.id,
        subtotal: montant,
        tps,
        tvq,
        total,
      }),
    });

    load();
  }

  if (loading) {
    return <div className="p-10">Chargement...</div>;
  }

  return (
    <div className="p-10 space-y-8">
      <h1 className="text-3xl font-bold text-primary">
        Gestion des Devis
      </h1>

      {devis.map((d) => (
        <div
          key={d.id}
          className="bg-white shadow rounded-xl p-6 space-y-4 border"
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="font-bold text-lg">
                {d.quoteNumber || "—"}
              </p>
              <p>{d.name}</p>
              <p className="text-sm text-gray-600">
                {d.address} — {d.postalCode}
              </p>
            </div>

            <span
              className={`px-3 py-1 rounded text-sm ${
                d.status === "nouveau"
                  ? "bg-yellow-100 text-yellow-800"
                  : d.status === "envoyé"
                  ? "bg-blue-100 text-blue-800"
                  : d.status === "accepté"
                  ? "bg-green-100 text-green-800"
                  : "bg-gray-200"
              }`}
            >
              {d.status}
            </span>
          </div>

          {d.email && (
            <p className="text-sm">Email : {d.email}</p>
          )}
          {d.phone && (
            <p className="text-sm">Téléphone : {d.phone}</p>
          )}

          {d.surfaces.length > 0 && (
            <div className="text-sm">
              <strong>Surfaces :</strong>{" "}
              {d.surfaces.join(", ")}
            </div>
          )}

          {d.message && (
            <div className="text-sm text-gray-700">
              <strong>Message :</strong> {d.message}
            </div>
          )}

          {/* Montant */}
          <div className="flex items-center gap-4">
            <input
              type="number"
              placeholder="Sous-total"
              className="border px-3 py-2 rounded w-40"
              onBlur={(e) =>
                calculerMontant(d, Number(e.target.value))
              }
            />
          </div>

          {d.total && (
            <div className="text-sm space-y-1">
              <p>Sous-total : {d.subtotal?.toFixed(2)} $</p>
              <p>TPS : {d.tps?.toFixed(2)} $</p>
              <p>TVQ : {d.tvq?.toFixed(2)} $</p>
              <p className="font-bold">
                Total : {d.total?.toFixed(2)} $
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
<a
  href={`/api/devis/pdf?id=${d.id}`}
  target="_blank"
  className="bg-gray-700 text-white px-4 py-2 rounded text-sm"
>
  PDF
</a>
            <button
              onClick={async () => {
                await fetch("/api/devis/send", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({ id: d.id }),
                });
                load();
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded text-sm"
            >
              Envoyer
            </button>

            <button
              onClick={async () => {
                await fetch("/api/devis", {
                  method: "PATCH",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    id: d.id,
                    devisStatus: "accepté",
                  }),
                });
                load();
              }}
              className="bg-green-600 text-white px-4 py-2 rounded text-sm"
            >
              Marquer accepté
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
