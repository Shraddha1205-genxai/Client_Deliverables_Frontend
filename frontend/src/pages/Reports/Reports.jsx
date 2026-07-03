import { AlertOctagon, BarChart3, ChevronRight, FileSpreadsheet, FileText, FolderKanban, RefreshCw, TrendingUp } from "lucide-react";
import MainLayout from "../../layouts/MainLayout";

const delayedDeliverables = [
  { id: "DEL-8042", title: "API Auth Layer Maps", client: "Acme Corporation", project: "SaaS Infrastructure Migration", overdue: "5 Days Past", assignee: "Marcus Vance" },
  { id: "DEL-7193", title: "Database Schema Export", client: "Nexus Labs LLC", project: "SaaS Infrastructure Migration", overdue: "3 Days Past", assignee: "Marcus Vance" },
  { id: "DEL-9021", title: "Wireframe Interactive Prototype", client: "Vanguard Tech", project: "UI/UX Component Library", overdue: "1 Day Past", assignee: "Elena Rostova" },
];

const projectReports = [
  { title: "SaaS Infrastructure Migration", client: "Acme Corporation & Nexus Labs LLC", deliverables: "24 / 28 Deliverables", track: "85.7% Track Volume", progress: 85.7 },
  { title: "UI/UX Component Library", client: "Vanguard Tech", deliverables: "4 / 18 Deliverables", track: "22.2% Track Volume", progress: 22.2 },
  { title: "Brand Strategy Framework", client: "Horizon Studio", deliverables: "8 / 8 Deliverables", track: "100% Track Volume", progress: 100 },
];

export default function Reports() {
  return (
    <MainLayout section="Reports" breadcrumbs={["Reports", "Analytics"]}>
      <div className="page-heading">
        <div>
          <h1>Performance Reports Engine</h1>
          <p>Audit organizational throughput, client health metrics, and workflow bottlenecks.</p>
        </div>
      </div>

      <section className="card client-toolbar">
        <div className="client-toolbar-left">
          <div className="report-action-copy">
            <strong>Reports Dashboard</strong>
            <p>Export, refresh, and monitor report performance from one place.</p>
          </div>
        </div>
        <div className="client-toolbar-actions">
          <button className="secondary-button"><FileSpreadsheet size={16} />Export Excel</button>
          <button className="secondary-button"><FileText size={16} />Export PDF</button>
          <button className="primary-button"><RefreshCw size={16} />Refresh Data</button>
        </div>
      </section>

      <section className="report-summary-grid">
        <div className="card report-summary-card">
          <span className="report-summary-label">Total Active Deliverables</span>
          <div className="report-summary-value">142</div>
          <div className="report-summary-change success"><TrendingUp size={14} /> +12%</div>
        </div>
        <div className="card report-summary-card">
          <span className="report-summary-label">Client Completion Rate</span>
          <div className="report-summary-value">94.2%</div>
          <div className="report-summary-change success"><TrendingUp size={14} /> +0.8%</div>
        </div>
        <div className="card report-summary-card">
          <span className="report-summary-label">Delayed Deliverables</span>
          <div className="report-summary-value">8</div>
          <div className="report-summary-change danger">Across 3 clients</div>
        </div>
        <div className="card report-summary-card">
          <span className="report-summary-label">Avg Revision Cycles</span>
          <div className="report-summary-value">1.4</div>
          <div className="report-summary-change success">Optimal Target</div>
        </div>
      </section>

      <section className="card client-table-card">
        <header className="detail-section-heading"><AlertOctagon size={17} /><h2>Delayed Deliverables Risk Registry</h2></header>
        <div className="table-scroll">
          <table className="client-table">
            <thead>
              <tr>
                <th>Deliverable ID & Name</th>
                <th>Associated Client</th>
                <th>Project Scope</th>
                <th>Days Overdue</th>
                <th className="align-right">Assignee</th>
              </tr>
            </thead>
            <tbody>
              {delayedDeliverables.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td><strong>{item.id}</strong><div>{item.title}</div></td>
                  <td>{item.client}</td>
                  <td>{item.project}</td>
                  <td><span className="status-pill danger"><i />{item.overdue}</span></td>
                  <td className="align-right">{item.assignee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card report-project-grid">
        <header className="detail-section-heading"><FolderKanban size={17} /><h2>Project-wise Velocity Report</h2></header>
        <div className="report-project-list">
          {projectReports.map((project) => (
            <article key={project.title} className="report-project-card">
              <div className="report-project-header">
                <div>
                  <h3>{project.title}</h3>
                  <small>{project.client}</small>
                </div>
                <div className="report-project-meta">
                  <strong>{project.deliverables}</strong>
                  <span>{project.track}</span>
                </div>
              </div>
              <div className="report-progress-track">
                <div className="report-progress-bar" style={{ width: `${project.progress}%` }} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </MainLayout>
  );
}
