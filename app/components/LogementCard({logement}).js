import Image from "next/image";
import Link from "next/link";

export default function LogementCard({ logement }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition duration-300">

      {/* Image */}
      <div className="relative w-full h-56">
        <Image
          src={logement.image}
          alt={logement.nom}
          fill
          className="object-cover"
        />
      </div>

      {/* Contenu */}
      <div className="p-5">
        <h2 className="text-xl font-bold text-slate-800 mb-2">
          {logement.nom}
        </h2>

        <p className="text-lg font-semibold text-blue-600 mb-4">
          {logement.prix} DT / nuit
        </p>

        <Link
          href={`/Logements/${logement.id}`}
          className="block text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Voir détails
        </Link>
      </div>
    </div>
  );
}