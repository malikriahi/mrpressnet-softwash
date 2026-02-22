"use client";

import { useEffect, useState } from "react";

export default function TechniciensPage() {
  const [techniciens, setTechniciens] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function load() {
    const res = await fetch("/api/techniciens");
    const data = await res.json();
    setTechniciens(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function addTechnicien() {
    if (!name) return;

    await fetch("/api/techniciens", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });

    setName("");
    setEmail("");
    load();
  }

  async function remove(id: number) {
    await fetch("/api/techniciens", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Techniciens
      </h1>

      <div className="bg-white p-4 rounded shadow space-y-3">
        <input
          type="text"
          placeholder="Nom"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border px-2 py-1 rounded w-full"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border px-2 py-1 rounded w-full"
        />

        <button
          onClick={addTechnicien}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Ajouter
        </button>
      </div>

      <div className="space-y-3">
        {techniciens.map((t) => (
          <div
            key={t.id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-gray-500">
                {t.email}
              </p>
            </div>

            <button
              onClick={() => remove(t.id)}
              className="text-red-500"
            >
              Supprimer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
