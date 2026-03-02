"use client";

import { useEffect, useState } from "react";

type Job = {
  id: number;
  status: string;
  scheduledDate: string;
  startTime?: string;
  endTime?: string;
  devis: {
    name: string;
    address: string;
  };
  technicien?: {
    name: string;
  };
};

export default function PlanningSemaine() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [weekOffset, setWeekOffset] = useState(0);

  async function load() {
    const res = await fetch("/api/planning-kanban");
    const data = await res.json();
    setJobs(data.jobs || []);
  }

  useEffect(() => {
    load();
  }, []);

  function getStartOfWeek(offset = 0) {
    const now = new Date();
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(now.setDate(diff));
    monday.setDate(monday.getDate() + offset * 7);
    return monday;
  }

  const startOfWeek = getStartOfWeek(weekOffset);

  const days = Array.from({ length: 7 }).map((_, i) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    return date;
  });

  function jobsForDay(date: Date) {
    return jobs.filter((job) => {
      if (!job.scheduledDate) return false;
      const jobDate = new Date(job.scheduledDate);
      return jobDate.toDateString() === date.toDateString();
    });
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => setWeekOffset(weekOffset - 1)}
          className="px-4 py-2 bg-gray-200 rounded"
        >
          ← Semaine précédente
        </button>

        <h1 className="text-2xl font-bold">
          Planning Hebdomadaire
        </h1>

        <button
          onClick={() => setWeekOffset(weekOffset + 1)}
          className="px-4 py-2 bg-gray-200 rounded"
        >
          Semaine suivante →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-4">
        {days.map((day) => (
          <div
            key={day.toISOString()}
            className="bg-gray-100 rounded p-3 min-h-[500px]"
          >
            <div className="font-bold text-sm mb-3">
              {day.toLocaleDateString("fr-CA", {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}
            </div>

            <div className="space-y-2">
              {jobsForDay(day).map((job) => (
                <div
                  key={job.id}
                  className="bg-white p-2 rounded shadow text-xs border-l-4 border-blue-500"
                >
                  <div className="font-semibold">
                    {job.devis.name}
                  </div>

                  <div>{job.devis.address}</div>

                  {job.startTime && job.endTime && (
                    <div className="text-green-600 font-medium">
                      {job.startTime} - {job.endTime}
                    </div>
                  )}

                  {job.technicien && (
                    <div className="text-gray-500">
                      👷 {job.technicien.name}
                    </div>
                  )}

                  <div className="text-gray-400">
                    {job.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
