"use client";

import { useEffect, useState } from "react";

type Job = {
  id: number;
  status: string;
  createdAt: string;
  client: {
    name: string;
    email: string;
  };
  estimate: {
    estimateNumber: string;
    total: number;
  };
};

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const res = await fetch("/api/jobs");
      const data = await res.json();

      if (Array.isArray(data)) {
        setJobs(data);
      } else {
        setJobs([]);
      }
    } catch (error) {
      console.error("LOAD JOBS ERROR:", error);
      setJobs([]);
    }

    setLoading(false);
  }

  async function updateStatus(jobId: number, status: string) {
    await fetch("/api/jobs/update", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ jobId, status }),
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
      <h1 className="text-3xl font-bold">Jobs</h1>

      {jobs.length === 0 && (
        <p className="text-gray-500">Aucun job.</p>
      )}

      {jobs.map((job) => (
        <div
          key={job.id}
          className="bg-white shadow rounded-xl p-6 border space-y-4"
        >
          {/* HEADER */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold">
                {job.estimate?.estimateNumber || "N/A"}
              </h2>

              <p className="text-sm text-gray-500">
                {job.client?.name} • {job.client?.email}
              </p>
            </div>

            <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-800 text-sm">
              {job.status}
            </span>
          </div>

          {/* TOTAL */}
          <div>
            Total :{" "}
            <strong>
              ${job.estimate?.total?.toFixed(2) || "0.00"}
            </strong>
          </div>

          {/* ACTIONS */}
          {job.status !== "terminé" && (
            <div className="flex gap-2">
              <button
                onClick={() =>
                  updateStatus(job.id, "en_cours")
                }
                className="bg-blue-600 text-white px-4 py-2 rounded hover:opacity-90"
              >
                Démarrer
              </button>

              <button
                onClick={() =>
                  updateStatus(job.id, "terminé")
                }
                className="bg-green-600 text-white px-4 py-2 rounded hover:opacity-90"
              >
                Terminer
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
