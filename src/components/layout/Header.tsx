import Link from "next/link";

export default function Header() {
  return (
    <header
      className="
        sticky top-0 z-50
        bg-white/80 backdrop-blur
        border-b border-slate-200
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-center">

        <nav className="flex items-center gap-6">

          {/* Accueil */}
          <Link
            href="/"
            className="
              px-5 py-2
              text-slate-700
              rounded-full
              hover:bg-slate-100
              transition
            "
          >
            Accueil
          </Link>

          {/* Contact */}
          <Link
            href="/contact"
            className="
              px-5 py-2
              text-slate-700
              rounded-full
              hover:bg-slate-100
              transition
            "
          >
            Contact
          </Link>

          {/* CTA */}
          <Link
            href="/devis"
            className="
              px-6 py-2
              bg-blue-700
              text-white
              rounded-full
              font-semibold
              shadow-sm
              hover:bg-blue-800
              transition
            "
          >
            Devis gratuit
          </Link>

        </nav>

      </div>
    </header>
  );
}
