import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">

          {/* COLONNE 1 */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-4">
              MR.NET-PRESS
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Nettoyage extérieur professionnel pour maisons,
              entrées, toitures et surfaces extérieures.
            </p>
          </div>

          {/* COLONNE 2 */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-4">
              Navigation
            </h3>
            <ul className="space-y-3 text-slate-600">
              <li>
                <Link href="/" className="hover:text-blue-700 transition">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-700 transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/devis" className="hover:text-blue-700 transition">
                  Devis gratuit
                </Link>
              </li>
            </ul>
          </div>

          {/* COLONNE 3 */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-4">
              Contact
            </h3>
            <p className="text-slate-600">
              Montréal et environs<br />
              Service sur rendez-vous
            </p>
          </div>

        </div>

        {/* BAS DU FOOTER */}
        <div className="mt-16 pt-6 border-t border-slate-200 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} MR.NET-PRESS — Tous droits réservés
        </div>

      </div>
    </footer>
  );
}
