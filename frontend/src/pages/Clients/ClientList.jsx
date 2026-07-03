import {
  ChevronLeft,
  ChevronRight,
  Download,
  MoreVertical,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

const clients = [
  { id: 1, initials: "AC", tone: "primary", name: "Acme Corporation", email: "billing@acme.com", projects: "4 Active Projects", deliverables: "32 Deliverables", progress: 75, progressTone: "success", status: "Active", statusTone: "success" },
  { id: 2, initials: "NL", tone: "warning", name: "Nexus Labs LLC", email: "contact@nexuslabs.io", projects: "2 Active Projects", deliverables: "14 Deliverables", progress: 40, progressTone: "primary", status: "Active", statusTone: "success" },
  { id: 3, initials: "VT", tone: "danger", name: "Vanguard Technologies", email: "ops@vanguardtech.net", projects: "1 Active Project", deliverables: "8 Deliverables", progress: 15, progressTone: "danger", status: "Pending Approval", statusTone: "warning" },
  { id: 4, initials: "HS", tone: "neutral", name: "Horizon Studio Inc.", email: "hello@horizonstudio.co", projects: "0 Active Projects", deliverables: "42 Deliverables", progress: 100, progressTone: "success", status: "Inactive", statusTone: "neutral" },
];

export default function ClientList() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeOnly, setActiveOnly] = useState(false);
  const [selected, setSelected] = useState([]);

  const visibleClients = useMemo(() => clients.filter((client) => {
    const matchesQuery = `${client.name} ${client.email}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (!activeOnly || client.status === "Active");
  }), [query, activeOnly]);

  const toggleAll = () => setSelected(selected.length === visibleClients.length ? [] : visibleClients.map((client) => client.id));
  const toggleClient = (id) => setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  const exportCsv = () => {
    const rows = [["Client", "Email", "Projects", "Deliverables", "Progress", "Status"], ...visibleClients.map((client) => [client.name, client.email, client.projects, client.deliverables, `${client.progress}%`, client.status])];
    const blob = new Blob([rows.map((row) => row.join(",")).join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "clients.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <MainLayout section="Clients">
      <div className="page-heading">
        <h1>Clients Directory</h1>
        <p>Manage account information, track active overarching project spaces, and client lifecycle stages.</p>
      </div>

      <section className="card client-toolbar">
        <div className="client-toolbar-left">
          <label className="search-box client-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search clients by name, company, or email..." /></label>
          <button className={`secondary-button ${activeOnly ? "filter-active" : ""}`} onClick={() => setActiveOnly((value) => !value)}><SlidersHorizontal size={16} />Active only</button>
        </div>
        <div className="client-toolbar-actions">
          <button className="secondary-button" onClick={exportCsv}><Download size={16} />Export CSV</button>
          <span className="divider" />
          <button className="primary-button" onClick={() => navigate("/clients/add")}><Plus size={17} />Add Client</button>
        </div>
      </section>

      <section className="card client-table-card">
        <div className="table-scroll">
          <table className="client-table">
            <thead><tr>
              <th><input type="checkbox" aria-label="Select all clients" checked={visibleClients.length > 0 && selected.length === visibleClients.length} onChange={toggleAll} /></th>
              <th>Client / Company</th><th>Open Projects</th><th>Total Deliverables</th><th>Pipeline Progress</th><th>Status</th><th className="align-right">Actions</th>
            </tr></thead>
            <tbody>
              {visibleClients.map((client) => (
                <tr key={client.id}>
                  <td><input type="checkbox" aria-label={`Select ${client.name}`} checked={selected.includes(client.id)} onChange={() => toggleClient(client.id)} /></td>
                  <td><div className="client-identity"><span className={`client-avatar ${client.tone}`}>{client.initials}</span><div><strong>{client.name}</strong><small>{client.email}</small></div></div></td>
                  <td>{client.projects}</td><td>{client.deliverables}</td>
                  <td><div className="client-progress"><strong>{client.progress}%</strong><div className="progress-track"><span className={client.progressTone} style={{ width: `${client.progress}%` }} /></div></div></td>
                  <td><span className={`status-pill ${client.statusTone}`}><i />{client.status}</span></td>
                  <td className="align-right"><button className="icon-button" aria-label={`Actions for ${client.name}`}><MoreVertical size={17} /></button></td>
                </tr>
              ))}
              {!visibleClients.length && <tr><td className="empty-table" colSpan="7">No clients match your search.</td></tr>}
            </tbody>
          </table>
        </div>
        <footer className="table-footer">
          <span>Showing {visibleClients.length ? 1 : 0} to {visibleClients.length} of {visibleClients.length} entries</span>
          <div className="pagination"><button disabled><ChevronLeft size={15} /></button><button className="current">1</button><button>2</button><button>3</button><button><ChevronRight size={15} /></button></div>
        </footer>
      </section>
    </MainLayout>
  );
}
