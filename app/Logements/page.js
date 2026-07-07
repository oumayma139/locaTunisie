import LogementList from "../components/LogementList";


export default function LogementsPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-itim text-center text-slate-800 mb-10">
        Nos Logements
      </h1>

      <LogementList />
    </main>
  );
}