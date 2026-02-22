"use client";

import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);

  async function load() {
    const res = await fetch("/api/dashboard");
    const data = await res.json();
    setStats(data);
  }

  useEffect(() => {
    load();
  }, []);

  if (!stats) return <div>Chargement...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">
        Dashboard
      </h1>

      {/* CARDS PRINCIPALES */}
      <div className="grid grid-cols-4 gap-6 mb-10">
        <StatCard
          title="Devis total"
          value={stats.devisTotal}
        />
        <StatCard
          title="Devis en attente"
          value={stats.devisEnAttente}
        />
        <StatCard
          title="Jobs total"
          value={stats.jobsTotal}
        />
        <StatCard
          title="Jobs aujourd’hui"
          value={stats.jobsToday}
        />
      </div>

      {/* STATUT JOBS */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <StatCard
          title="Planifiés"
          value={stats.jobsPlanifies}
        />
        <StatCard
          title="En cours"
          value={stats.jobsEnCours}
        />
        <StatCard
          title="Terminés"
          value={stats.jobsTermines}
        />
      </div>

      {/* CHARGE TECHNICIENS */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="font-bold mb-4">
          Charge par technicien
        </h2>

        {stats.chargeTech.map((t: any) => (
          <div
            key={t.name}
            className="flex justify-between border-b py-2"
          >
            <span>{t.name}</span>
            <span className="font-semibold">
              {t.jobs} job(s)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="text-gray-500 text-sm">
        {title}
      </div>
      <div className="text-3xl font-bold mt-2">
        {value}
      </div>
    </div>
  );
}
