import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="w-full bg-white shadow-sm px-6 py-4 flex items-center justify-between">

      {/* LOGO */}
      <div className="text-2xl font-bold text-blue-600">
        🏠 LocaTunisie
      </div>

      {/* MENU */}
      <ul className="hidden md:flex gap-8 text-slate-700 font-medium">
        <li>
          <Link href="/" className="hover:text-blue-600 transition">
            Accueil
          </Link>
        </li>

        <li>
          <Link href="/Logements" className="hover:text-blue-600 transition">
            Logements
          </Link>
        </li>

        <li>
          <Link href="/Inscription" className="hover:text-blue-600 transition">
            Inscription
          </Link>
        </li>

        <li>
          <Link href="/Contact" className="hover:text-blue-600 transition">
            Contact
          </Link>
        </li>
      </ul>

      {/* BOUTON CONNEXION */}
      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
        Connexion
      </button>
    </nav>
  );
}