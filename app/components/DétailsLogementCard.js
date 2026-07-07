"use client";

import Image from "next/image";

export default function DetailLogementCard({ logement }) {

  const reserver = () => {
    alert("Réservation confirmée");
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">

      {/* Image */}
      <div className="relative w-full h-96">
        <Image
          src={logement.image}
          alt={logement.nom}
          fill
          className="object-cover"
        />
      </div>

      {/* Informations */}
      <div className="p-8">

        <h1 className="text-4xl font-itim text-slate-800 mb-4">
          {logement.nom}
        </h1>

        <p className="text-blue-600 font-bold text-xl mb-3">
          {logement.prix} DT / nuit
        </p>

        <p className="text-slate-600 mb-3">
          Catégorie : {logement.categorie}
        </p>

        <p className="text-slate-700 mb-6">
          {logement.description}
        </p>


        <button
          onClick={reserver}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Réserver
        </button>

      </div>

    </div>
  );
}