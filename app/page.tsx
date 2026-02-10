import { FaHome } from "react-icons/fa";
import {
  getTotalIncidents,
  getAvgResolutionTime,
  getTotalIncidentsDueSoon,
  getTotalOpenIncidents,
  getTotalOverdueIncidents,
  getSLACompliance,
  getChartData,
} from '@/lib/helpers'
import { StatusChart } from "@/components/status-chart";

export default function Home() {

  const total_incidents = getTotalIncidents();
  const avg_resolution_time = getAvgResolutionTime();
  const total_incidents_due_soon = getTotalIncidentsDueSoon(3);
  const total_open_incidents = getTotalOpenIncidents();
  const total_overdue_incidents = getTotalOverdueIncidents();
  const sla_compliance = getSLACompliance();
  const chart_data = getChartData();

  return (
    <div className="flex min-h-screen items-center justify-center bg-white font-sans dark:bg-black p-10">
      <main className="flex min-h-screen w-full flex-col items-start justify-start bg-white dark:bg-black sm:items-start">
        
        <section>
          {/* page title */}
          <p className="text-4xl font-extrabold">Dashboard</p>

          {/* breadcrumb */}
          <div className="flex items-center py-4">
            <FaHome size={20} className="text-gray-400 mr-2" /><p className="text-gray-400 text-xl"> / Home</p>
          </div>

          {/* KPI CARDS */}
          <div className="flex flex-col items-center justify-center mt-4">

            {/* grid with KPAs */}
            <div className="grid grid-cols-4 gap-4">

              {/* 1. total incidents */}
              <div className="flex flex-col items-start justify-between p-4 w-36 bg-black rounded-xl h-30">
                <p className="text-white text-sm">Total incidents</p>
                <p className="text-white text-4xl font-extrabold">{total_incidents}</p>
              </div>

              {/* 2. open incidents */}
              <div className="flex flex-col items-start justify-between p-4 w-36 bg-white border-2 border-black rounded-xl h-30">
                <p className="text-black text-sm">Open incidents</p>
                <p className="text-black text-4xl font-extrabold">{total_open_incidents}</p>
              </div>

              {/* 3. overdue incidents */}
              <div className="flex flex-col items-start justify-between p-4 w-36 bg-white rounded-xl border-2 border-black h-30">
                <p className="text-black text-sm">Overdue incidents</p>
                <p className="text-black text-4xl font-extrabold">{total_overdue_incidents}</p>
              </div>

              {/* 4. due soon */}
              <div className="flex flex-col items-start justify-between p-4 w-36 bg-white rounded-xl border-2 border-black h-30">
                <p className="text-black text-sm">Incidents due soon (in 3 days)</p>
                <p className="text-black text-4xl font-extrabold">{total_incidents_due_soon}</p>
              </div>

              {/* 5. avg resolution time */}
              <div className="flex flex-col items-start justify-between p-4 w-36 bg-white rounded-xl border-2 border-black h-30">
                <p className="text-black text-sm">Avg resolution time (days)</p>
                <p className="text-black text-4xl font-extrabold">{avg_resolution_time}</p>
              </div>

              {/* 6. SLA compliance */}
              <div className="flex flex-col items-start justify-between p-4 w-36 bg-white rounded-xl border-2 border-black h-30">
                <p className="text-black text-sm">SLA compliance (%)</p>
                <p className="text-black text-4xl font-extrabold">{sla_compliance}</p>
              </div>
            </div>
          </div>
        </section>

        {/* STATUS BREAKDOWN */}
        <section className="w-full">

          {/* stacked bar chart showing: new, in review, investigation, resolved, closed */}
          {/* under the chart, clickable legend that filters list */}

          <h1 className="text-black text-3xl font-extrabold mt-20">Status Breakdown</h1>

          <StatusChart data={chart_data} />
        </section>
        {/* URGENT CASES LIST */}

        {/* Needs attention panel - short list max 5-7 of: overdue incidents, due soon, unassigned incidents */}
        {/* each row: incident id, category, status, deadline (with overview by x days), assigned handler (or "Unassigned"), quick action - assign handler, open incident  */}

        {/* INCIDENT TRENDS */}

        {/* simple bar chart showing incidents created over time */}
        {/* toggle last 6 days, last 30 days, last 6 months */}
        {/* overlay of closed incidents line for throughput comparison */}

        {/* CATEGORY DISTRIBUTION */}

        {/* a compact chart showing incidents by category - corruption, bribery, etc */}

        {/* TEAM WORKLOAD */}

        {/* table showing: handler name, open incidents assigned, overdue incidents, avg resolution time */}
        {/* admin should be able to click handler and show filtered incident list  */}

        {/* RECENT ACTIVITY FEED */}

        {/* a chronological feed: deadline updated, INC-003 assigned to Jane Doe, Status changed from investigation - resolved, new message from reporter INC-003 */}

        {/* REPORTING LINK HEALTH */}

        {/* small panel showing: company reporting link, status: "Active", last incident submitted: 2 days ago */}

        {/* IF NO INCIDENTS YET, SHOW: No reports submitted yet, reporting link, encourage sharing internally */}

        {/* IF INCIDENTS EXIST BUT NONE URGENT: All incidents within SLA! 🎉 */}

      </main>
    </div>
  );
}
