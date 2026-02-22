export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-slate-900 text-white p-6">
        <h2 className="text-xl font-bold mb-6">
          Admin MR.NET-PRESS
        </h2>

        <nav className="flex flex-col gap-3">
          <a href="/admin">Dashboard</a>
          <a href="/admin/devis">Devis</a>
          <a href="/admin/jobs">Jobs</a>
          <a href="/admin/techniciens">Techniciens</a>
          <a href="/admin/planning">Planning</a>
        </nav>
      </aside>

      <main className="flex-1 p-10 bg-gray-50">
        {children}
      </main>
    </div>
  );
}
