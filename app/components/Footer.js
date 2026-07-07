import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-white mt-10">

      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* COPYRIGHT */}
        <p className="text-sm text-slate-300">
          LocaTunisie © 2025
        </p>

        {/* CONTACT */}
        <Link
          href="/Contact"
          className="text-sm hover:text-blue-400 transition"
        >
          Contactez-nous
        </Link>

        {/* RÉSEAUX SOCIAUX */}
        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-blue-400 transition">
            Facebook
          </a>
          <a href="#" className="hover:text-pink-400 transition">
            Instagram
          </a>
          <a href="#" className="hover:text-sky-400 transition">
            Twitter
          </a>
        </div>

      </div>
    </footer>
  );
}