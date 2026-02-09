import Link from "next/link";
import Logo from "../components/ui/Logo";

export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <Logo size={56} />
          <span className="font-bold text-blue-900 text-lg">
            MR.NET-PRESS
          </span>
        </div>

        <nav className="flex gap-6 text-blue-900 font-medium">
          <Link href="/">Accueil</Link>
          <Link href="/devis">Devis</Link>
          <Link href="/contact">Contact</Link>
        </nav>

      </div>
    </header>
  );
}
