import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Bannière */}
      <section
        className="h-[80vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('/banner.jpg')",
        }}
      >
        {/* Fond sombre transparent */}
        <div className="bg-black/50 w-full h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-5xl font-itim text-white mb-4">
            Bienvenue sur LocaTunisie
          </h1>

          <p className="text-white text-lg max-w-2xl mb-8">
            Découvrez les meilleurs logements partout en Tunisie et réservez
            facilement votre prochain séjour.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/Logements"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Voir les logements
            </Link>

            <Link
              href="/Contact"
              className="bg-white hover:bg-gray-200 text-blue-600 px-6 py-3 rounded-lg font-semibold transition"
            >
              Contactez-nous
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}