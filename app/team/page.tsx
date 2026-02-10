import { FaHome } from "react-icons/fa";
import { getAllHandlersWithDetails } from "@/lib/helpers";

export default async function TeamPage() {
  const handlers = await getAllHandlersWithDetails();

  return (
    <div className="flex min-h-screen items-center justify-center bg-white font-sans dark:bg-black">
      <main className="flex min-h-screen w-full flex-col items-start justify-start p-10 bg-white dark:bg-black">

        {/* page title */}
        <p className="text-4xl font-extrabold text-black dark:text-white">
          Team
        </p>

        {/* breadcrumb */}
        <div className="flex items-center py-4">
          <FaHome size={20} className="text-gray-400 mr-2" />
          <p className="text-gray-400 text-xl"> / Team</p>
        </div>

        {/* handlers table */}
        <table className="w-full mt-6 border border-black dark:border-white">
          <thead>
            <tr>
              <th className="border border-white bg-black text-white text-sm font-bold px-4 py-3 text-start">
                Handler
              </th>
              <th className="border border-white bg-black text-white text-sm font-bold px-4 py-3 text-start">
                Email
              </th>
              <th className="border border-white bg-black text-white text-sm font-bold px-4 py-3 text-start">
                Total Assigned
              </th>
              <th className="border border-white bg-black text-white text-sm font-bold px-4 py-3 text-start">
                Open
              </th>
              <th className="border border-white bg-black text-white text-sm font-bold px-4 py-3 text-start">
                Overdue
              </th>
              <th className="border border-white bg-black text-white text-sm font-bold px-4 py-3 text-start">
                Avg Resolution (days)
              </th>
            </tr>
          </thead>

          <tbody>
            {handlers.map(handler => (
              <tr key={handler.handler_id}>
                <td className="border border-black dark:border-white px-4 py-2 text-black dark:text-white text-sm">
                  {handler.name}
                </td>
                <td className="border border-black dark:border-white px-4 py-2 text-black dark:text-white text-sm">
                  {handler.email}
                </td>
                <td className="border border-black dark:border-white px-4 py-2 text-black dark:text-white text-sm">
                  {handler.total_assigned_incidents}
                </td>
                <td className="border border-black dark:border-white px-4 py-2 text-black dark:text-white text-sm">
                  {handler.total_open_incidents}
                </td>
                <td className="border border-black dark:border-white px-4 py-2 text-black dark:text-white text-sm">
                  {handler.total_overdue_incidents}
                </td>
                <td className="border border-black dark:border-white px-4 py-2 text-black dark:text-white text-sm">
                  {handler.avg_resolution_time_days ?? "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </main>
    </div>
  );
}
