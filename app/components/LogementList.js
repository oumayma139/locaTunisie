import logements from "../data/logement";
import LogementCard from "./LogementCard({logement})";

export default function LogementList() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">
        Nos logements
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {logements.map((logement) => (
          <LogementCard
            key={logement.id}
            logement={logement}
          />
        ))}
      </div>
    </section>
  );
}