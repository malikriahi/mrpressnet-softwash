"use client";

import { useRouter } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-slate-900 text-white p-6">
        <h2 className="text-xl font-bold mb-6">
          Admin MR.NET-PRESS
        </h2>

        <nav className="flex flex-col gap-3 mb-6">
          <a href="/admin">Dashboard</a>
          <a href="/admin/requests">Requests</a>
          <a href="/admin/estimates">Estimates</a>
          <a href="/admin/invoices">Invoices</a>
          <a href="/admin/jobs">Jobs</a>
          <a href="/admin/techniciens">Techniciens</a>
          <a href="/admin/jobs/calendar">Planning</a>
        </nav>

        <button
          onClick={handleLogout}
          className="bg-red-600 px-3 py-2 rounded text-sm"
        >
          Déconnexion
        </button>
      </aside>

      <main className="flex-1 p-10 bg-gray-50">
        {children}
      </main>
    </div>
  );
}
