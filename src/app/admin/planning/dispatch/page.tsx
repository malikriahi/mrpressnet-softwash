"use client";

import { useEffect, useState } from "react";

type Job = {
  id: number;
  status: string;
  estimate: {
    estimateNumber: string;
    total: number;
  };
  client: {
    name: string;
  };
  technicienId?: number;
};

type Technicien = {
  id: number;
  name: string;
};

export default function DispatchPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [techs, setTechs] = useState<Technicien[]>([]);

  async function load() {
    const jobsRes = await fetch("/api/jobs");
    const jobsData = await jobsRes.json();

    const techRes = await fetch("/api/techniciens");
    const techData = await techRes.json();

    setJobs(jobsData);
    setTechs(techData);
  }

  useEffect(() => {
    load();
  }, []);

  async function assign(jobId: number, techId: number) {
    await fetch("/api/jobs/assign", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        jobId,
        technicienId: techId,
      }),
    });

    load();
  }

  return (
    <div className="p-10 space-y-10">
      <h1 className="text-3xl font-bold">
        Dispatch Planning
      </h1>

      <div className="grid grid-cols-3 gap-6">
        {techs.map((tech) => (
          <div
            key={tech.id}
            className="bg-white shadow rounded-xl p-4"
          >
            <h2 className="font-bold mb-4">
              {tech.name}
            </h2>

            {jobs
              .filter((j) => j.technicienId === tech.id)
              .map((job) => (
                <div
                  key={job.id}
                  className="border p-3 rounded mb-2"
                >
                  <p className="font-semibold">
                    {job.estimate.estimateNumber}
                  </p>

                  <p className="text-sm">
                    {job.client.name}
                  </p>

                  <p className="text-sm">
                    ${job.estimate.total}
                  </p>
                </div>
              ))}
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">
          Jobs non assignés
        </h2>

        {jobs
          .filter((j) => !j.technicienId)
          .map((job) => (
            <div
              key={job.id}
              className="border p-4 rounded mb-2"
            >
              <p>
                {job.estimate.estimateNumber} —{" "}
                {job.client.name}
              </p>

              <div className="flex gap-2 mt-2">
                {techs.map((tech) => (
                  <button
                    key={tech.id}
                    onClick={() =>
                      assign(job.id, tech.id)
                    }
                    className="bg-black text-white px-3 py-1 rounded text-sm"
                  >
                    {tech.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
