"use client";

export default function Carousel() {
  return (
    <section className="py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-playfair text-center mb-16">
        Avant / Après
        </h2>

        <div className="relative">

          <div
            id="carousel"
            className="
              flex gap-6 overflow-x-auto scroll-smooth
              snap-x snap-mandatory
              scrollbar-hide pb-4
            "
          >
            {[
              "maison/maison1.webp",
              "maison/maison2.webp",

              "entree/driveway1.webp",
              "entree/driveway2.webp",

              "toiture/toiture1.webp",
              "toiture/toiture2.webp",

              "terasse/terasse1.webp",
              "terasse/terasse3.webp",


              "commercial/commercial1.webp",
              "commercial/commercial2.webp",


            ].map((img) => (
              <div
                key={img}
                className="
                  min-w-[80%] md:min-w-[45%] lg:min-w-[30%]
                  snap-center
                  rounded-2xl overflow-hidden
                  shadow-lg bg-white
                "
              >
                <img
                  src={`/images/${img}`}
                  alt="Exemple de nettoyage"
                  className="w-full h-72 object-cover"
                />
              </div>
            ))}
          </div>

          {/* BOUTON GAUCHE */}
          <button
            onClick={() => {
              const el = document.getElementById("carousel");
              el?.scrollBy({ left: -400, behavior: "smooth" });
            }}
            className="
              absolute left-0 top-1/2 -translate-y-1/2
              bg-white shadow-md rounded-full p-3
              hover:bg-slate-100 transition
            "
          >
            ‹
          </button>

          {/* BOUTON DROIT */}
          <button
            onClick={() => {
              const el = document.getElementById("carousel");
              el?.scrollBy({ left: 400, behavior: "smooth" });
            }}
            className="
              absolute right-0 top-1/2 -translate-y-1/2
              bg-white shadow-md rounded-full p-3
              hover:bg-slate-100 transition
            "
          >
            ›
          </button>

        </div>

        <p className="text-center text-sm text-slate-500 mt-10">
          Images à titre illustratif
        </p>

      </div>
    </section>
  );
}
