import { FaHome } from "react-icons/fa";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white font-sans dark:bg-black p-10">
      <main className="flex min-h-screen w-full flex-col items-start justify-start bg-white dark:bg-black sm:items-start">

        {/* page title */}
        <p className="text-4xl font-extrabold">Dashboard</p>

        {/* breadcrumb */}
        <div className="flex items-center py-4">
          <FaHome size={20} className="text-gray-400 mr-2" /><p className="text-gray-400 text-xl"> / Home</p>
        </div>

        {/* KPI CARDS */}

        {/* 1. total incidents */}
        {/* 2. open incidents */}
        {/* 3. overdue incidents */}
        {/* 4. due soon */}
        {/* 5. avg resolution time */}
        {/* 6. SLA compliance */}


        {/* STATUS BREAKDOWN */}

        {/* stacked bar chart showing: new, in review, investigation, resolved, closed */}
        {/* under the chart, clickable legend that filters list */}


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
