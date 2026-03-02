"use client";

import { useEffect, useState } from "react";
import {
  DndContext,
  closestCenter,
  useDroppable,
  useDraggable,
} from "@dnd-kit/core";

export default function PlanningPage() {
  const [techniciens, setTechniciens] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [selectedJob, setSelectedJob] = useState<any>(null);

  async function load() {
    const res = await fetch("/api/planning-kanban");
    const data = await res.json();
    setTechniciens(data.techniciens || []);
    setJobs(data.jobs || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDragEnd(event: any) {
    const { active, over } = event;
    if (!over) return;

    const jobId = Number(active.id);
    const newTechId =
      over.id === "unassigned" ? null : Number(over.id);

    await fetch("/api/jobs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: jobId,
        technicienId: newTechId,
      }),
    });

    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        Planning Techniciens
      </h1>

      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-6 overflow-x-auto">

          <Column
            id="unassigned"
            title="Non assignés"
            count={jobs.filter((j) => !j.technicienId).length}
          >
            {jobs
              .filter((j) => !j.technicienId)
              .map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onClick={() => setSelectedJob(job)}
                />
              ))}
          </Column>

          {techniciens.map((tech) => {
            const techJobs = jobs.filter(
              (j) => j.technicienId === tech.id
            );

            return (
              <Column
                key={tech.id}
                id={tech.id}
                title={tech.name}
                count={techJobs.length}
              >
                {techJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onClick={() => setSelectedJob(job)}
                  />
                ))}
              </Column>
            );
          })}
        </div>
      </DndContext>

      {selectedJob && (
        <EditModal
          job={selectedJob}
          techniciens={techniciens}
          onClose={() => setSelectedJob(null)}
          onSave={load}
        />
      )}
    </div>
  );
}

function Column({ id, title, count, children }: any) {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className="bg-gray-100 p-4 rounded w-80 min-h-[600px]"
    >
      <div className="flex justify-between mb-4">
        <h2 className="font-bold">{title}</h2>
        <span className="bg-gray-300 text-sm px-2 py-1 rounded">
          {count}
        </span>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function JobCard({ job, onClick }: any) {
  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({
      id: job.id.toString(),
    });

  const style = transform
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white p-4 rounded shadow border-l-4 border-blue-500"
    >
      {/* Zone DRAG */}
      <div
        {...listeners}
        {...attributes}
        className="cursor-grab"
      >
        <div className="font-semibold">
          {job.devis.name}
        </div>

        <div className="text-sm text-gray-600 mb-2">
          {job.devis.address}
        </div>
      </div>

      {/* STATUT */}
      <div className="mt-2 text-xs font-medium inline-block px-2 py-1 rounded bg-gray-200">
        {job.status}
      </div>

      {/* DATE */}
      {job.scheduledDate && (
        <div className="text-xs bg-blue-50 px-2 py-1 rounded mt-2 inline-block">
          📅 {new Date(job.scheduledDate).toLocaleDateString()}
        </div>
      )}

      {/* HEURE */}
      {job.startTime && job.endTime && (
        <div className="text-xs bg-green-50 px-2 py-1 rounded mt-1 inline-block">
          🕒 {job.startTime} - {job.endTime}
        </div>
      )}

      {/* BOUTON EDIT */}
      <button
        onClick={onClick}
        className="mt-3 text-sm text-blue-600 underline"
      >
        Modifier
      </button>
    </div>
  );
}
function EditModal({ job, techniciens, onClose, onSave }: any) {
  const [form, setForm] = useState({
    scheduledDate: job.scheduledDate?.split("T")[0] || "",
    startTime: job.startTime || "",
    endTime: job.endTime || "",
    technicienId: job.technicienId || "",
    status: job.status,
  });

  async function save() {
    await fetch("/api/jobs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: job.id,
        ...form,
      }),
    });

    onSave();
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96 space-y-4">
        <h2 className="font-bold text-lg">
          Modifier le job
        </h2>

        <input
          type="date"
          value={form.scheduledDate}
          onChange={(e) =>
            setForm({ ...form, scheduledDate: e.target.value })
          }
          className="w-full border p-2 rounded"
        />

        <div className="flex gap-2">
          <input
            type="time"
            value={form.startTime}
            onChange={(e) =>
              setForm({ ...form, startTime: e.target.value })
            }
            className="w-full border p-2 rounded"
          />
          <input
            type="time"
            value={form.endTime}
            onChange={(e) =>
              setForm({ ...form, endTime: e.target.value })
            }
            className="w-full border p-2 rounded"
          />
        </div>

        <select
          value={form.technicienId}
          onChange={(e) =>
            setForm({
              ...form,
              technicienId: Number(e.target.value),
            })
          }
          className="w-full border p-2 rounded"
        >
          <option value="">Non assigné</option>
          {techniciens.map((t: any) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>

        <select
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
          className="w-full border p-2 rounded"
        >
          <option value="planifié">Planifié</option>
          <option value="en_cours">En cours</option>
          <option value="terminé">Terminé</option>
          <option value="annulé">Annulé</option>
        </select>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Annuler
          </button>
          <button
            onClick={save}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Sauvegarder
          </button>
        </div>
      </div>
    </div>
  );
}
