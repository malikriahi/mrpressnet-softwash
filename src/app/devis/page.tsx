"use client";

import { useEffect, useRef, useState } from "react";

export default function DevisPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [surfaces, setSurfaces] = useState<string[]>([]);

  const addressInputRef = useRef<HTMLInputElement | null>(null);

  function toggleSurface(value: string) {
    setSurfaces((prev) =>
      prev.includes(value)
        ? prev.filter((s) => s !== value)
        : [...prev, value]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Veuillez indiquer votre nom.");
      return;
    }
    if (!address.trim()) {
      setError("Veuillez indiquer l’adresse du lieu à nettoyer.");
      return;
    }
    if (!postalCode.trim()) {
      setError("Veuillez indiquer le code postal.");
      return;
    }
    const postalRegex = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/;
    if (!postalRegex.test(postalCode.trim())) {
      setError("Veuillez entrer un code postal valide (ex: H2X 1Y4).");
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setError("Veuillez indiquer un téléphone ou un courriel.");
      return;
    }
    if (surfaces.length === 0) {
      setError("Veuillez sélectionner au moins une surface à nettoyer.");
      return;
    }

    setSubmitted(true);
  }

  // ===== GOOGLE PLACES AUTOCOMPLETE =====
  useEffect(() => {
    if (!addressInputRef.current) return;

    const loadScript = () =>
      new Promise<void>((resolve) => {
        if (document.getElementById("google-maps")) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.id = "google-maps";
        script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`;
        script.async = true;
        script.onload = () => resolve();
        document.body.appendChild(script);
      });

    loadScript().then(() => {
      // @ts-ignore
      const autocomplete = new google.maps.places.Autocomplete(
        addressInputRef.current!,
        {
          componentRestrictions: { country: "ca" },
          fields: ["address_components", "formatted_address"],
          types: ["address"],
        }
      );

      // @ts-ignore
      autocomplete.addListener("place_changed", () => {
        // @ts-ignore
        const place = autocomplete.getPlace();
        if (!place.address_components) return;

        setAddress(place.formatted_address || "");

        const postal = place.address_components.find((c: any) =>
          c.types.includes("postal_code")
        );
        if (postal) {
          setPostalCode(postal.long_name.toUpperCase());
        }
      });
    });
  }, []);

  return (
    <main className="bg-gray-50 min-h-screen">

      {/* ================= HERO ================= */}
      <section className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">
            Demande de devis gratuit
          </h1>
          <p className="text-gray-700">
            Réponse rapide, sans engagement.
          </p>
        </div>
      </section>

      {/* ================= CONTENU ================= */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">

          {submitted ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-6">✅</div>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">
                Merci pour votre demande
              </h2>
              <p className="text-gray-700">
                Nous vous contacterons rapidement pour confirmer les détails.
              </p>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
                  {error}
                </div>
              )}

              {/* NOM */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Votre nom"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              </div>

              {/* ADRESSE (AUTOCOMPLETE) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Adresse
                </label>
                <input
                  ref={addressInputRef}
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Commencez à taper l’adresse…"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              </div>

              {/* CODE POSTAL */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Code postal
                </label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value.toUpperCase())}
                  placeholder="H2X 1Y4"
                  className="w-full border rounded-lg px-4 py-3 uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              </div>

              {/* CONTACT */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="514 000 0000"
                    className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Courriel
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemple@email.com"
                    className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
                  />
                </div>
              </div>

              {/* SURFACES */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Qu’est-ce que vous souhaitez nettoyer ?
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "Maison / façade",
                    "Entrée / trottoir",
                    "Toiture",
                    "Terrasse",
                    "Bâtiment commercial",
                  ].map((item) => (
                    <label
                      key={item}
                      className={`flex items-center gap-3 border rounded-lg p-4 cursor-pointer transition
                        ${
                          surfaces.includes(item)
                            ? "border-blue-900 bg-blue-50"
                            : "hover:border-blue-900"
                        }`}
                    >
                      <input
                        type="checkbox"
                        checked={surfaces.includes(item)}
                        onChange={() => toggleSurface(item)}
                        className="accent-blue-900"
                      />
                      <span className="text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* UPLOAD */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ajouter des photos (optionnel)
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="w-full border rounded-lg px-4 py-3 text-sm"
                />
              </div>

              {/* BOUTON */}
              <button
                type="submit"
                className="w-full mt-4 py-4 bg-blue-900 text-white font-semibold rounded-xl shadow hover:scale-[1.02] transition"
              >
                Envoyer la demande
              </button>

            </form>
          )}

        </div>
      </section>

    </main>
  );
}

