"use client";

import { useEffect, useState } from "react";
import LogoutButton from "@/components/LogoutButton";

type DevisStatus =
  | "nouveau"
  | "envoyé"
  | "accepté"
  | "refusé"
  | "annulé";

type Job = {
  scheduledDate: string;
  scheduledTime: string;
};

type Devis = {
  id: number;
  name: string;
  address: string;
  postalCode: string;
  surfaces: string[];
  status: DevisStatus;
  job?: Job;
};

export default function AdminPage() {
  const [devis, setDevis] = useState<Devis[]>([]);

  async function load() {
    const data = await fetch("/api/devis").then(r => r.json());
    setDevis(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function update(data: any) {
    await fetch("/api/devis", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    load();
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-12">
          <h1 className="text-3xl font-bold text-primary">
            Admin — Devis & Jobs
          </h1>
          <LogoutButton />
        </div>

        {devis.map(d => (
          <div key={d.id} className="bg-white p-6 rounded shadow mb-6">
            <p className="font-semibold">{d.name}</p>
            <p className="text-sm text-gray-600">{d.address}</p>

            {/* STATUT */}
            <div className="flex gap-3 mt-3">
              {d.status === "nouveau" && (
                <button
                  onClick={() => update({ id: d.id, status: "envoyé" })}
                  className="bg-blue-600 text-white px-3 py-1 rounded"
                >
                  Envoyer le devis
                </button>
              )}

              {d.status === "envoyé" && (
                <button
                  onClick={() => update({ id: d.id, status: "accepté" })}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Accepté
                </button>
              )}
            </div>

            {/* JOB */}
            {d.status === "accepté" && !d.job && (
              <button
                onClick={() => update({ id: d.id, createJob: true })}
                className="mt-4 bg-green-700 text-white px-4 py-2 rounded"
              >
                Créer le job
              </button>
            )}

            {d.job && (
              <div className="mt-4 flex gap-4">
                <input
                  type="date"
                  value={d.job.scheduledDate}
                  onChange={e =>
                    update({
                      id: d.id,
                      scheduledDate: e.target.value,
                    })
                  }
                  className="border px-2 py-1 rounded"
                />
                <input
                  type="time"
                  value={d.job.scheduledTime}
                  onChange={e =>
                    update({
                      id: d.id,
                      scheduledTime: e.target.value,
                    })
                  }
                  className="border px-2 py-1 rounded"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}

