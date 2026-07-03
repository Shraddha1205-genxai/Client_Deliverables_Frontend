import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  MoreHorizontal,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";
import MainLayout from "../../layouts/MainLayout";

const deliverables = [
  { id: "DLV-101", name: "API Authentication Layer", project: "SaaS Infrastructure Migration", assignee: "Marcus Vance", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=50&q=80", due: "May 24, 2026", dueKey: "overdue", priority: "High", priorityTone: "danger", status: "In Progress", statusTone: "primary" },
  { id: "DLV-102", name: "Brand Style Guidelines v2", project: "Brand Strategy Framework", assignee: "Elena Rostova", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=50&q=80", due: "June 02, 2026", dueKey: "month", priority: "Medium", priorityTone: "warning", status: "Under Review", statusTone: "warning" },
  { id: "DLV-103", name: "Initial Security Audit", project: "E-Commerce Gateway Deployment", assignee: "Sarah Jenkins", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=50&q=80", due: "May 12, 2026", dueKey: "month", priority: "Low", priorityTone: "neutral", status: "Completed", statusTone: "success" },
  { id: "DLV-104", name: "Database Schema Export", project: "SaaS Infrastructure Migration", assignee: "Unassigned", due: "June 15, 2026", dueKey: "month", priority: "High", priorityTone: "danger", status: "Not Started", statusTone: "neutral" },
];

export default function DeliverableList() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [due, setDue] = useState("all");

  const visibleDeliverables = useMemo(() => deliverables.filter((item) => {
    const matchesQuery = `${item.id} ${item.name} ${item.project}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (status === "all" || item.status === status) && (priority === "all" || item.priority === priority) && (due === "all" || item.dueKey === due);
  }), [query, status, priority, due]);

  const exportData = () => {
    const rows = [["ID", "Deliverable", "Project", "Assigned To", "Due Date", "Priority", "Status"], ...visibleDeliverables.map((item) => [item.id, item.name, item.project, item.assignee, item.due, item.priority, item.status])];
    const blob = new Blob([rows.map((row) => row.join(",")).join("\n")], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "deliverables.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <MainLayout section="Deliverables">
      <div className="page-heading"><h1>Deliverables Inventory</h1><p>Comprehensive overview of all task-level deliverables across the organizational project landscape.</p></div>

      <section className="card deliverable-toolbar">
        <label className="search-box deliverable-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by deliverable name or ID..." /></label>
        <div className="deliverable-filters">
          <label><span>Status:</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All Statuses</option><option>Not Started</option><option>In Progress</option><option>Under Review</option><option>Completed</option></select></label>
          <label><span>Priority:</span><select value={priority} onChange={(event) => setPriority(event.target.value)}><option value="all">All Priorities</option><option>High</option><option>Medium</option><option>Low</option></select></label>
          <label><span>Due Date:</span><select value={due} onChange={(event) => setDue(event.target.value)}><option value="all">Any Time</option><option value="today">Today</option><option value="week">This Week</option><option value="month">This Month</option><option value="overdue">Overdue</option></select></label>
          <span className="divider" />
          <button className="secondary-button" onClick={exportData}><Download size={15} />Export Data</button>
        </div>
      </section>

      <section className="card deliverable-table-card">
        <div className="table-scroll"><table className="deliverable-table">
          <thead><tr><th>Deliverable & Project</th><th>Assigned To</th><th>Due Date</th><th>Priority</th><th>Current Status</th><th className="align-right">Actions</th></tr></thead>
          <tbody>
            {visibleDeliverables.map((item) => <tr key={item.id}>
              <td><strong>{item.name}</strong><small>Project: {item.project}</small></td>
              <td><div className="deliverable-assignee">{item.image ? <img src={item.image} alt={item.assignee} /> : <span>UN</span>}<span className={!item.image ? "unassigned" : ""}>{item.assignee}</span></div></td>
              <td><span className={item.dueKey === "overdue" ? "overdue-date" : ""}>{item.dueKey === "overdue" && <AlertCircle size={13} />}{item.due}</span></td>
              <td><span className={`priority-label ${item.priorityTone}`}>{item.priority}</span></td>
              <td><span className={`status-pill ${item.statusTone}`}>{item.status}</span></td>
              <td className="align-right"><button className="icon-button" aria-label={`Actions for ${item.name}`}><MoreHorizontal size={17} /></button></td>
            </tr>)}
            {!visibleDeliverables.length && <tr><td className="empty-table" colSpan="6">No deliverables match the selected filters.</td></tr>}
          </tbody>
        </table></div>
        <footer className="table-footer"><span>Displaying {visibleDeliverables.length} of 142 deliverables</span><div className="pagination"><button disabled><ChevronLeft size={15} /></button><button className="current">1</button><button>2</button><button>3</button><button><ChevronRight size={15} /></button></div></footer>
      </section>
    </MainLayout>
  );
}
