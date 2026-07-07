import { Home } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full h-16 flex items-center justify-center relative bg-white shadow-sm">
      
      {/* Icône à gauche */}
      <div className="absolute left-4">
        <Home className="w-6 h-6 text-slate-700" />
      </div>

      {/* Titre centré */}
      <h1 className="text-3xl font-itim text-slate-800">
        LocaTunisie
      </h1>

    </header>
  );
}