import {
  AlertCircle,
  Calendar,
  CheckSquare,
  LayoutGrid,
  List,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

const projects = [
  { id: 1, client: "Acme Corporation", title: "SaaS Infrastructure Migration", description: "Decoupling centralized storage components into localized responsive API endpoints.", status: "In Progress", statusKey: "active", tone: "primary", progress: 64, deliverables: "12/18 Deliverables", due: "June 24, 2026" },
  { id: 2, client: "Nexus Labs LLC", title: "UI/UX Component Library", description: "Formulating a modern strict multi-layered palette canvas using ShadCN mapping criteria.", status: "Delayed", statusKey: "delayed", tone: "danger", progress: 35, deliverables: "4/22 Deliverables", due: "June 08, 2026", alert: true },
  { id: 3, client: "Vanguard Tech", title: "E-Commerce Gateway Deployment", description: "Structuring programmatic transaction nodes, merchant verification systems, and ledger exports.", status: "Under Review", statusKey: "review", tone: "warning", progress: 92, deliverables: "11/12 Deliverables", due: "June 02, 2026" },
  { id: 4, client: "Horizon Studio", title: "Brand Strategy Framework", description: "Corporate re-alignment documentation mapping structural visibility strategies.", status: "Completed", statusKey: "completed", tone: "success", progress: 100, deliverables: "8/8 Deliverables", due: "Completed May 2026" },
];

function ProjectCard({ project, listView, onOpen }) {
  const DeliverableIcon = project.alert ? AlertCircle : CheckSquare;
  return (
    <article className={`card project-card ${listView ? "list-view" : ""}`} role="link" tabIndex="0" onClick={onOpen} onKeyDown={(event) => event.key === "Enter" && onOpen()}>
      <div className="project-main">
        <div className="project-meta"><span>{project.client}</span><span className={`project-status ${project.tone}`}>{project.status}</span></div>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
      </div>
      <div className="project-progress">
        <div><span>Execution Progress</span><strong>{project.progress}%</strong></div>
        <div className="progress-track"><span className={project.tone} style={{ width: `${project.progress}%` }} /></div>
      </div>
      <footer className="project-footer">
        <span className={project.alert ? "danger-text" : ""}><DeliverableIcon size={14} />{project.deliverables}</span>
        <span><Calendar size={14} />{project.due}</span>
      </footer>
    </article>
  );
}

export default function ProjectList() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [view, setView] = useState("grid");

  const visibleProjects = useMemo(() => projects.filter((project) => {
    const matchesQuery = `${project.title} ${project.client} ${project.description}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (status === "all" || project.statusKey === status);
  }), [query, status]);

  return (
    <MainLayout section="Projects">
      <div className="project-page-heading">
        <div className="page-heading">
          <h1>Projects Workspace</h1>
          <p>Track initiatives, monitor execution speed, and coordinate deliverable groupings.</p>
        </div>
        <div className="layout-toggle">
          <button className={view === "grid" ? "active" : ""} title="Grid View" onClick={() => setView("grid")}><LayoutGrid size={17} /></button>
          <button className={view === "list" ? "active" : ""} title="List View" onClick={() => setView("list")}><List size={17} /></button>
        </div>
      </div>

      <section className="card project-toolbar">
        <div className="project-toolbar-left">
          <label className="search-box project-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search operational projects..." /></label>
          <label className="status-filter"><span>Status:</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All Projects</option><option value="active">Active Execution</option><option value="review">Under Review</option><option value="completed">Completed Space</option><option value="delayed">Delayed / Blocked</option></select></label>
        </div>
        <div className="project-toolbar-actions">
          <button className="secondary-button"><SlidersHorizontal size={16} />Settings</button>
          <button className="primary-button" onClick={() => navigate("/projects/add") }><Plus size={17} />Create Project</button>
        </div>
      </section>

      <section className={`project-grid ${view === "list" ? "project-list-view" : ""}`}>
        {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} listView={view === "list"} onOpen={() => navigate(`/projects/${project.id}`, { state: { project } })} />)}
        {!visibleProjects.length && <div className="card project-empty">No projects match your search and status filter.</div>}
      </section>
    </MainLayout>
  );
}
