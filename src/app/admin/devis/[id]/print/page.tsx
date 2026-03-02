import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function PrintDevis({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numericId = Number(id);

  if (!numericId || isNaN(numericId)) {
    return notFound();
  }

  const devis = await prisma.devis.findUnique({
    where: { id: numericId },
  });

  if (!devis) return notFound();

  return (
    <html>
      <head>
        <title>{'Devis {devis.quoteNumber}'}</title>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.onload = function() {
                window.print();
              }
            `,
          }}
        />
      </head>
      <body className="p-10 bg-white text-black">
        <div className="max-w-3xl mx-auto space-y-6">

          <h1 style={{ textAlign: "center", fontSize: "28px" }}>
            MR.NET-PRESS
          </h1>

          <hr />

          <p><strong>Devis #:</strong> {devis.quoteNumber}</p>
          <p><strong>Date:</strong> {new Date(devis.createdAt).toLocaleDateString()}</p>

          <hr />

          <p><strong>Client:</strong> {devis.name}</p>
          <p><strong>Adresse:</strong> {devis.address}</p>
          <p><strong>Code postal:</strong> {devis.postalCode}</p>

          <hr />

          <p><strong>Surfaces :</strong></p>
          <ul>
            {devis.surfaces.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>

          <hr />

          <p>Sous-total : {devis.subtotal?.toFixed(2) || "0.00"} $</p>
          <p>TPS : {devis.tps?.toFixed(2) || "0.00"} $</p>
          <p>TVQ : {devis.tvq?.toFixed(2) || "0.00"} $</p>
          <h2>
            TOTAL : {devis.total?.toFixed(2) || "0.00"} $
          </h2>

          <br />

          <p style={{ fontSize: "12px" }}>
            Le client doit mettre à disposition de l'eau courante.
          </p>
          <p style={{ fontSize: "12px" }}>
            La société n'est pas responsable des dommages intérieurs.
          </p>

        </div>
      </body>
    </html>
  );
}
