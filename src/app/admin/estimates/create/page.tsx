"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

type Item = {
  description: string;
  quantity: number;
  unitPrice: number;
};

export default function CreateEstimate() {
  const params = useSearchParams();
  const requestId = params.get("requestId");

  const [client, setClient] = useState<any>(null);
  const [items, setItems] = useState<Item[]>([
    { description: "", quantity: 1, unitPrice: 0 },
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!requestId) return;

    async function loadRequest() {
      const res = await fetch(`/api/request/${requestId}`);
      const data = await res.json();
      setClient(data.client);
    }

    loadRequest();
  }, [requestId]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );

  const tps = subtotal * 0.05;
  const tvq = subtotal * 0.09975;
  const total = subtotal + tps + tvq;

  function updateItem(index: number, field: keyof Item, value: any) {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  }

  function addItem() {
    setItems([...items, { description: "", quantity: 1, unitPrice: 0 }]);
  }

  async function handleSubmit() {
    if (!client) return alert("Client introuvable");

    setLoading(true);

    await fetch("/api/estimates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientId: client.id,
        requestId,
        items,
      }),
    });

    setLoading(false);
    alert("Estimate créé");
  }

  if (!client) return <div className="p-10">Chargement...</div>;

  return (
    <div className="p-10 space-y-6">
      <h1 className="text-3xl font-bold">
        Estimate pour {client.name}
      </h1>

      <div className="text-gray-600">
        {client.email} • {client.phone}
      </div>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="grid grid-cols-3 gap-4">
            <input
              placeholder="Description"
              value={item.description}
              onChange={(e) =>
                updateItem(index, "description", e.target.value)
              }
              className="border p-2 rounded"
            />
            <input
              type="number"
              value={item.quantity}
              onChange={(e) =>
                updateItem(index, "quantity", Number(e.target.value))
              }
              className="border p-2 rounded"
            />
            <input
              type="number"
              value={item.unitPrice}
              onChange={(e) =>
                updateItem(index, "unitPrice", Number(e.target.value))
              }
              className="border p-2 rounded"
            />
          </div>
        ))}
      </div>

      <button
        onClick={addItem}
        className="bg-gray-200 px-4 py-2 rounded"
      >
        Ajouter ligne
      </button>

      <div className="border-t pt-6 space-y-2">
        <p>Sous-total : ${subtotal.toFixed(2)}</p>
        <p>TPS : ${tps.toFixed(2)}</p>
        <p>TVQ : ${tvq.toFixed(2)}</p>
        <p className="font-bold text-xl">
          Total : ${total.toFixed(2)}
        </p>
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-black text-white px-6 py-3 rounded"
      >
        {loading ? "Création..." : "Créer Estimate"}
      </button>
    </div>
  );
}
