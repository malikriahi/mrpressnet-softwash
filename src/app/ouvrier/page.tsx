"use client";

import { useEffect, useState } from "react";
import LogoutButton from "@/components/LogoutButton";

type Job = {
  id: number;
  clientName: string;
  address: string;
  surfaces: string[];
  status: string;
  scheduledDate: string;
  scheduledTime: string;
};

export default function OuvrierPage() {
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    fetch("/api/jobs")
      .then((r) => r.json())
      .then(setJobs);
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-3xl font-bold text-primary">
            Mes jobs
          </h1>
          <LogoutButton />
        </div>

        {jobs.length === 0 && (
          <p>Aucun job pour le moment.</p>
        )}

        {jobs.map((j) => (
          <div
            key={j.id}
            className="bg-white p-6 rounded-xl shadow mb-6"
          >
            <p className="font-semibold text-lg">
              {j.clientName}
            </p>
            <p className="text-sm text-gray-600">
              {j.address}
            </p>

            <p className="mt-2 text-sm">
              📅 {j.scheduledDate || "À planifier"}{" "}
              {j.scheduledTime}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
