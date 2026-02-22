"use client";

import { useEffect, useState } from "react";

export default function PlanningPage() {
  const today = new Date().toISOString().slice(0, 10);

  const [jobs, setJobs] = useState<any[]>([]);
  const [techniciens, setTechniciens] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState(today);

  async function load() {
    const res = await fetch("/api/planning");
    const data = await res.json();
    setJobs(data.jobs);
    setTechniciens(data.techniciens);
  }

  useEffect(() => {
    load();
  }, []);

  async function assignJob(jobId: number, technicienId: number) {
    await fetch("/api/jobs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: jobId,
        technicienId,
      }),
    });

    load();
  }

  async function updateStatus(jobId: number, status: string) {
    await fetch("/api/jobs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: jobId,
        status,
      }),
    });

    load();
  }

  function statusColor(status: string) {
    switch (status) {
      case "planifié":
        return "bg-yellow-50";
      case "en_cours":
        return "bg-blue-50";
      case "terminé":
        return "bg-green-50";
      case "annulé":
        return "bg-red-50";
      default:
        return "bg-white";
    }
  }

  const statusOptions = [
    "planifié",
    "attribué",
    "en_cours",
    "terminé",
    "annulé",
    "reporté",
  ];

  // 🔎 Filtrage par date
  const filteredJobs = jobs.filter(
    (j) =>
      j.scheduledDate &&
      new Date(j.scheduledDate)
        .toISOString()
        .slice(0, 10) === selectedDate
  );

  const nonAssigned = filteredJobs.filter(
    (j) => !j.technicienId
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        Planning du {new Date(selectedDate).toLocaleDateString()}
      </h1>

      {/* FILTRE DATE */}
      <div className="mb-6 flex items-center gap-4">
        <label className="font-medium">
          Changer la date :
        </label>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) =>
            setSelectedDate(e.target.value)
          }
          className="border px-3 py-2 rounded"
        />

        <button
          onClick={() => setSelectedDate(today)}
          className="text-sm text-blue-600 underline"
        >
          Aujourd’hui
        </button>
      </div>

      <div className="grid grid-cols-4 gap-6">

        {/* Jobs non attribués */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold mb-4 flex justify-between">
            Non attribués
            <span className="text-xs bg-gray-200 px-2 py-1 rounded">
              {nonAssigned.length}
            </span>
          </h2>

          {nonAssigned.length === 0 && (
            <div className="text-sm text-gray-500">
              Aucun job
            </div>
          )}

          {nonAssigned.map((job) => (
            <div
              key={job.id}
              className="border p-3 rounded mb-3"
            >
              <div className="font-semibold">
                {job.devis.name}
              </div>

              <div className="text-sm">
                {job.devis.address}
              </div>

              <div className="text-xs mt-1">
                🕒 {job.scheduledTime || "Heure non définie"}
              </div>

              <div className="mt-2">
                {techniciens.map((tech) => (
                  <button
                    key={tech.id}
                    onClick={() =>
                      assignJob(job.id, tech.id)
                    }
                    className="bg-blue-600 text-white text-xs px-2 py-1 mr-2 mb-2 rounded"
                  >
                    {tech.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Colonnes techniciens */}
        {techniciens.map((tech) => {
          const techJobs = filteredJobs.filter(
            (j) => j.technicienId === tech.id
          );

          return (
            <div
              key={tech.id}
              className="bg-white p-4 rounded shadow"
            >
              <h2 className="font-bold mb-4 flex justify-between items-center">
                {tech.name}
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                  {techJobs.length} job(s)
                </span>
              </h2>

              {techJobs.length === 0 && (
                <div className="text-sm text-gray-400">
                  Aucun job
                </div>
              )}

              {techJobs.map((job) => (
                <div
                  key={job.id}
                  className={`border p-3 rounded mb-3 ${statusColor(
                    job.status
                  )}`}
                >
                  <div className="font-semibold">
                    {job.devis.name}
                  </div>

                  <div className="text-sm">
                    {job.devis.address}
                  </div>

                  <div className="text-xs mt-1">
                    🕒 {job.scheduledTime ||
                      "Heure non définie"}
                  </div>

                  <select
                    value={job.status}
                    onChange={(e) =>
                      updateStatus(job.id, e.target.value)
                    }
                    className="mt-2 w-full border rounded text-xs p-1"
                  >
                    {statusOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
