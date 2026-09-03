"use client";

import { useState } from "react";

export default function DevisPage() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [surfaces, setSurfaces] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function toggleSurface(surface: string) {
    setSurfaces((prev) =>
      prev.includes(surface)
        ? prev.filter((s) => s !== surface)
        : [...prev, surface]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    await fetch("/api/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        address,
        postalCode,
        phone,
        email,
        surfaces,
        message,
      }),
    });

    setSubmitted(true);
    setLoading(false);
  }

  if (submitted) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
        <div className="bg-white p-10 rounded-xl shadow text-center max-w-md">
          <h1 className="text-2xl font-bold text-primary mb-4">
            Demande envoyée
          </h1>
          <p className="text-gray-700">
            Merci pour votre demande.  
            Nous vous contacterons rapidement.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16">


      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">

        <h1 className="text-3xl font-bold text-primary mb-8 text-center">
          Demande de devis
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* NOM */}
          <div>
            <label className="block font-medium mb-1">Nom</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border px-4 py-3 rounded"
            />
          </div>

          {/* ADRESSE */}
          <div>
            <label className="block font-medium mb-1">Adresse</label>
            <input
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border px-4 py-3 rounded"
            />
          </div>

          {/* CODE POSTAL */}
          <div>
            <label className="block font-medium mb-1">Code postal</label>
            <input
              required
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              className="w-full border px-4 py-3 rounded"
            />
          </div>

          {/* CONTACT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Téléphone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border px-4 py-3 rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border px-4 py-3 rounded"
              />
            </div>
          </div>

          {/* SURFACES */}
          <div>
            <label className="block font-medium mb-2">
              Surfaces à nettoyer
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "Maison / façade",
                "Entrée / trottoir",
                "Toiture",
                "Terrasse",
                "Bâtiment commercial",
              ].map((s) => (
                <label
                  key={s}
                  className="flex items-center gap-2 border rounded px-4 py-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={surfaces.includes(s)}
                    onChange={() => toggleSurface(s)}
                  />
                  {s}
                </label>
              ))}
            </div>
          </div>

          {/* MESSAGE */}
          <div>
            <label className="block font-medium mb-1">
              Informations supplémentaires
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border px-4 py-3 rounded"
            />
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-4 rounded-xl font-semibold hover:opacity-90 transition"
          >
            {loading ? "Envoi..." : "Envoyer la demande"}
          </button>

        </form>


      </div>
    </main>
  );
}
