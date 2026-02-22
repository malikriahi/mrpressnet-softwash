

"use client";

import { useEffect, useState } from "react";

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);

  async function load() {
    const res = await fetch("/api/devis");
    const data = await res.json();
    const onlyJobs = data.filter((d: any) => d.job);
    setJobs(onlyJobs);
  }

  useEffect(() => {
    load();
  }, []);

  async function update(id: number, data: any) {
    await fetch("/api/devis", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...data }),
    });

    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Gestion des Jobs
      </h1>

      {jobs.length === 0 && (
        <p className="text-gray-500">
          Aucun job pour le moment.
        </p>
      )}

      {jobs.map((d) => (
        <div
          key={d.id}
          className="bg-white p-5 rounded shadow space-y-3"
        >
          <div>
            <p className="font-semibold">
              {d.name}
            </p>
            <p className="text-sm text-gray-600">
              {d.address}
            </p>
          </div>

          <div className="flex gap-3 items-center">
            <input
              type="date"
              value={
                d.job.scheduledDate
                  ? d.job.scheduledDate.split("T")[0]
                  : ""
              }
              onChange={(e) =>
                update(d.id, {
                  scheduledDate: e.target.value,
                })
              }
              className="border px-2 py-1 rounded"
            />

            <input
              type="time"
              value={d.job.scheduledTime || ""}
              onChange={(e) =>
                update(d.id, {
                  scheduledTime: e.target.value,
                })
              }
              className="border px-2 py-1 rounded"
            />

            <select
              value={d.job.status}
              onChange={(e) =>
                update(d.id, {
                  status: e.target.value,
                })
              }
              className="border px-2 py-1 rounded"
            >
              <option value="non_planifié">
                Non planifié
              </option>
              <option value="planifié">
                Planifié
              </option>
              <option value="en_cours">
                En cours
              </option>
              <option value="terminé">
                Terminé
              </option>
              <option value="annulé">
                Annulé
              </option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}
