import logements from "@/app/data/logement";
import DetailLogementCard from "@/app/components/DétailsLogementCard";

export default async function LogementDetailPage({ params }) {

  const { id } = await params;

  const logement = logements.find(
    (item) => item.id === Number(id)
  );

  if (!logement) {
    return (
      <h1 className="text-center text-3xl mt-10">
        Logement introuvable
      </h1>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 py-10 px-6">
      <DetailLogementCard logement={logement} />
    </main>
  );
}