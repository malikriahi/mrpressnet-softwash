"use client";

import { useEffect, useState } from "react";

type Devis = {
  id: number;
  name: string;
  address: string;
  postalCode: string;
  phone?: string;
  email?: string;
  surfaces: string[];
  message?: string;
  status: string;
  createdAt: string;
  job?: any;
};

export default function AdminDevisPage() {
  const [devisList, setDevisList] = useState<Devis[]>([]);

  async function load() {
    const res = await fetch("/api/devis");
    const data = await res.json();
    setDevisList(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: number, status: string) {
    await fetch("/api/devis", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        devisStatus: status,
      }),
    });

    load();
  }

  async function sendDevis(id: number) {
    await fetch("/api/send-devis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ devisId: id }),
    });

    alert("Devis envoyé au client");
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        Gestion des Devis
      </h1>

      <div className="space-y-6">
        {devisList.map((devis) => (
          <div
            key={devis.id}
            className="bg-white p-6 rounded shadow space-y-4"
          >
            <div>
              <strong>Client :</strong> {devis.name}
            </div>

            <div>
              <strong>Adresse :</strong> {devis.address}
            </div>

            <div>
              <strong>Code postal :</strong>{" "}
              {devis.postalCode}
            </div>

            <div>
              <strong>Téléphone :</strong>{" "}
              {devis.phone || "-"}
            </div>

            <div>
              <strong>Email :</strong>{" "}
              {devis.email || "-"}
            </div>

            <div>
              <strong>Surfaces :</strong>{" "}
              {devis.surfaces.join(", ")}
            </div>

            {devis.message && (
              <div>
                <strong>Message :</strong> {devis.message}
              </div>
            )}

            <div>
              <strong>Statut :</strong> {devis.status}
            </div>

            <div className="flex gap-3 flex-wrap pt-2">
              <button
                onClick={() =>
                  updateStatus(devis.id, "accepte")
                }
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Accepter
              </button>

              <button
                onClick={() =>
                  updateStatus(devis.id, "refuse")
                }
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Refuser
              </button>

              <button
                onClick={() => sendDevis(devis.id)}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Envoyer au client
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
