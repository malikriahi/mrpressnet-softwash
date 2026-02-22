import Carousel from "../components/ui/Carousel";

export default function Home() {
  return (
    <main>

      {/* ================= HERO ================= */}
      <section className="relative bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-5xl mx-auto px-6 py-36 text-center">

          {/* LOGO */}
          <img
            src="/branding/logo.svg"
            alt="MR.NET-PRESS logo"
            className="mx-auto mb-14"
            style={{ width: "400px", height: "auto" }}
          />

          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
            Nettoyage extérieur
            <span className="block text-blue-700 mt-2">
              professionnel & durable
            </span>
          </h1>

          <p className="mt-8 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Valorisez votre propriété avec un nettoyage
            respectueux des matériaux et des surfaces.
          </p>

          <div className="mt-12">
            <a
              href="/devis"
              className="
                inline-flex items-center gap-3
                px-10 py-5
                bg-blue-700 text-white
                rounded-full
                font-semibold
                shadow-lg shadow-blue-700/30
                hover:shadow-xl hover:shadow-blue-700/40
                hover:-translate-y-0.5
                transition
              "
            >
              Demande de devis gratuit
              <span className="text-xl">→</span>
            </a>
          </div>

        </div>
      </section>

      {/* ================= CARROUSEL ================= */}
      <Carousel />


      {/* ================= SERVICES ================= */}

      {/* ================= SERVICES ================= */}
      {/* ================= SERVICES ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl font-bold text-center text-blue-900 mb-14">
            Ce que nous nettoyons
          </h2>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* LIGNE 1 */}
            <div className="bg-white p-6 rounded-xl shadow flex flex-col h-full
                            transition transform hover:-translate-y-1 hover:shadow-lg">
              <div className="text-3xl mb-4">🏠</div>
              <h3 className="text-xl font-semibold text-blue-900 mb-2">
                Maison & façade
              </h3>
              <p className="text-gray-700 flex-grow">
                Nettoyage des murs extérieurs pour redonner
                une apparence propre et soignée à votre maison.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow flex flex-col h-full
                            transition transform hover:-translate-y-1 hover:shadow-lg">
              <div className="text-3xl mb-4">🚗</div>
              <h3 className="text-xl font-semibold text-blue-900 mb-2">
                Entrée & trottoir
              </h3>
              <p className="text-gray-700 flex-grow">
                Élimination des traces noires, saletés
                et dépôts sur les surfaces au sol.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow flex flex-col h-full
                            transition transform hover:-translate-y-1 hover:shadow-lg">
              <div className="text-3xl mb-4">🏠⬆️</div>
              <h3 className="text-xl font-semibold text-blue-900 mb-2">
                Toiture
              </h3>
              <p className="text-gray-700 flex-grow">
                Nettoyage en douceur pour enlever mousse
                et saletés sans abîmer les bardeaux.
              </p>
            </div>

            {/* LIGNE 2 CENTRÉE */}
            <div className="md:col-span-3 flex justify-center gap-8">

              <div className="w-full md:w-1/3 bg-white p-6 rounded-xl shadow flex flex-col h-full
                              transition transform hover:-translate-y-1 hover:shadow-lg">
                <div className="text-3xl mb-4">🌿</div>
                <h3 className="text-xl font-semibold text-blue-900 mb-2">
                  Terrasse
                </h3>
                <p className="text-gray-700 flex-grow">
                  Nettoyage des surfaces extérieures pour
                  retrouver une zone propre et sécuritaire.
                </p>
              </div>

              <div className="w-full md:w-1/3 bg-white p-6 rounded-xl shadow flex flex-col h-full
                              transition transform hover:-translate-y-1 hover:shadow-lg">
                <div className="text-3xl mb-4">🏢</div>
                <h3 className="text-xl font-semibold text-blue-900 mb-2">
                  Bâtiment commercial
                </h3>
                <p className="text-gray-700 flex-grow">
                  Nettoyage extérieur des commerces et immeubles
                  pour une image professionnelle et accueillante.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>


      {/* ================= COMMENT ÇA SE PASSE ================= */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-3xl font-bold text-blue-900 mb-14">
            Comment ça se passe
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <div className="p-6">
              <div className="text-4xl mb-4">📩</div>
              <h3 className="text-xl font-semibold text-blue-900 mb-2">
                1. Demande de devis
              </h3>
              <p className="text-gray-700">
                Vous nous décrivez ce que vous souhaitez nettoyer.
                Le devis est gratuit et sans engagement.
              </p>
            </div>

            <div className="p-6">
              <div className="text-4xl mb-4">🧼</div>
              <h3 className="text-xl font-semibold text-blue-900 mb-2">
                2. Intervention adaptée
              </h3>
              <p className="text-gray-700">
                Nous utilisons la méthode appropriée à chaque surface,
                sans abîmer les matériaux.
              </p>
            </div>

            <div className="p-6">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-semibold text-blue-900 mb-2">
                3. Résultat visible
              </h3>
              <p className="text-gray-700">
                Vous constatez immédiatement la différence
                sur vos surfaces extérieures.
              </p>
            </div>

          </div>
        </div>
      </section>





      {/* ================= CTA DEVIS ================= */}
      <section className="py-16 px-6 bg-blue-900 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
          Vous voulez savoir combien ça coûte ?
        </h2>

        <p className="text-blue-100 mb-8">
          Devis gratuit, sans engagement.
        </p>

        <a
          href="/devis"
          className="
            inline-block px-10 py-4
            bg-white text-blue-900 font-semibold
            rounded-xl shadow
            hover:scale-105 transition
          "
        >
          Demande de devis gratuit
        </a>
      </section>





      {/* ================= PÉDAGOGIE ================= */}
      <section className="py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-playfair text-center mb-16">
            Avant / Après
            <span className="block text-blue-700 mt-2">
              comprendre la différence
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-blue-700 mb-3">
                Avant
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Saleté, mousse et traces qui ternissent
                l’apparence des surfaces.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-blue-700 mb-3">
                Notre intervention
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Méthodes adaptées à chaque surface,
                efficaces et sécuritaires.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-blue-700 mb-3">
                Après
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Surfaces propres, nettes et lumineuses,
                avec un résultat durable.
              </p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}
