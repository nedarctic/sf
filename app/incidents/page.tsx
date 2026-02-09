import { FaHome } from "react-icons/fa";

export default function IncidentPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-start justify-start p-10 bg-white dark:bg-black sm:items-start">
        
        {/* page title */}
        <p className="text-4xl font-extrabold">Incidents</p>

        {/* breadcrumb */}
        <div className="flex items-center py-4">
          <FaHome size={20} className="text-gray-400 mr-2" /><p className="text-gray-400 text-xl"> / Incidents</p>
        </div>
        
      </main>
    </div>
  );
}
