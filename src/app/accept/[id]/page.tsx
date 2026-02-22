"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function AcceptPage() {
  const { id } = useParams();
  const [devis, setDevis] = useState<any>(null);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    fetch(`/api/devis`)
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((d: any) => d.id === Number(id));
        setDevis(found);
      });
  }, [id]);

  async function handleAccept() {
    await fetch("/api/accept-devis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    setAccepted(true);
  }

  if (!devis) return <div className="p-10">Chargement...</div>;

  if (accepted)
    return (
      <div className="p-10">
        <h2 className="text-2xl font-bold text-green-600">
          Merci, votre devis est accepté.
        </h2>
      </div>
    );

  return (
    <div className="p-10 space-y-6 max-w-2xl">
      <h1 className="text-3xl font-bold">
        Acceptation du devis
      </h1>

      <div>
        <p><strong>Client:</strong> {devis.name}</p>
        <p><strong>Adresse:</strong> {devis.address}</p>
      </div>

      <div className="border p-4 rounded bg-gray-50 text-sm">
        <h3 className="font-bold mb-2">
          Conditions générales
        </h3>

        <p>
          Le client doit fournir un accès à l’eau courante.
        </p>

        <p>
          MR.NET-PRESS n’est pas responsable des défauts
          préexistants ou infiltrations liées à un manque
          d’étanchéité.
        </p>

        <p>
          La responsabilité est limitée au montant facturé.
        </p>
      </div>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          onChange={(e) =>
            setAccepted(e.target.checked)
          }
        />
        J’accepte les conditions générales
      </label>

      <button
        onClick={handleAccept}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Accepter le devis
      </button>
    </div>
  );
}
