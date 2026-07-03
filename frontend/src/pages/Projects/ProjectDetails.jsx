import {
  Check,
  CheckSquare,
  Edit3,
  FileText,
  Milestone,
  Plus,
  RefreshCw,
  UserPlus,
  Users,
} from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

const fallbackProject = {
  client: "Acme Corporation",
  title: "SaaS Infrastructure Migration",
  description: "Programmatic decoupling of legacy centralized data storage structures and localized operational elements. Formulating responsive isolated container instances, configuring multi-layered security parameters, and constructing automated ledger endpoints.",
  status: "In Progress",
  tone: "primary",
  progress: 64,
};

const milestones = [
  { phase: "Phase 1", title: "Architecture Mapping", date: "Completed Mar 2026", state: "complete" },
  { phase: "Phase 2", title: "Data Layer Decoupling", date: "Target: June 30, 2026", state: "active" },
  { phase: "Phase 3", title: "Gateway Execution", date: "Target: July 2026", state: "pending" },
  { phase: "Phase 4", title: "Handoff Validation", date: "Target: Aug 2026", state: "pending" },
];

const deliverables = [
  { name: "API Endpoint Configuration Maps", due: "June 04, 2026", priority: "High", priorityTone: "danger", user: "Marcus Vance", status: "Under Review", statusTone: "warning" },
  { name: "Decoupled Storage Schema Validation", due: "June 18, 2026", priority: "Medium", priorityTone: "warning", user: "Elena Rostova", status: "In Progress", statusTone: "primary" },
  { name: "Legacy Schema Structural Audit", due: "May 20, 2026", priority: "Low", priorityTone: "neutral", user: "Sarah Jenkins", status: "Completed", statusTone: "success" },
];

const team = [
  { name: "Sarah Jenkins", role: "Project Lead / PM", tasks: "Owner", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" },
  { name: "Marcus Vance", role: "Senior Backend Architect", tasks: "4 Tasks", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" },
  { name: "Elena Rostova", role: "Database Infrastructure Engineer", tasks: "2 Tasks", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" },
];

function DetailHeading({ icon: Icon, children, aside }) {
  return <header className="detail-section-heading"><span><Icon size={17} /><h2>{children}</h2></span>{aside}</header>;
}

export default function ProjectDetails() {
  const { projectId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const project = { ...fallbackProject, ...state?.project };

  return (
    <MainLayout section={`PRJ-2026-${projectId}`} breadcrumbs={["Projects", `PRJ-2026-${projectId}`]}>
      <header className="project-detail-title">
        <div><div><h1>{project.title}</h1><span className={`status-pill ${project.tone}`}><i />{project.status}</span></div><p>Account Anchor: <strong>{project.client}</strong></p></div>
        <div className="detail-actions"><button className="secondary-button"><Edit3 size={16} />Edit Project</button><button className="primary-button" onClick={() => navigate("/deliverables/create", { state: { project, projectId } })}><Plus size={17} />Create Deliverable</button></div>
      </header>

      <div className="project-detail-grid">
        <div className="project-detail-main">
          <section className="card detail-card">
            <DetailHeading icon={FileText}>Project Overview</DetailHeading>
            <p className="overview-copy">{project.description}</p>
            <div className="metadata-grid">
              <div><span>Start Date</span><strong>Jan 12, 2026</strong></div><div><span>Target Date</span><strong>Aug 18, 2026</strong></div>
              <div><span>Overall Progress</span><strong className="success-text">{project.progress}% Completed</strong></div><div><span>Budget Allocation</span><strong>$48,500 USD</strong></div>
            </div>
          </section>

          <section className="card detail-card">
            <DetailHeading icon={Milestone} aside={<small>Phase 2 of 4 Active</small>}>Project Timeline View</DetailHeading>
            <div className="milestone-grid">{milestones.map((item) => <article className={`milestone-card ${item.state}`} key={item.phase}>{item.state === "complete" && <Check size={13} />}{item.state === "active" && <RefreshCw size={13} />}<span>{item.phase}</span><h3>{item.title}</h3><p>{item.date}</p></article>)}</div>
          </section>

          <section className="card deliverables-card">
            <DetailHeading icon={CheckSquare} aside={<div className="detail-tabs"><button className="active">All (18)</button><button>Pending (6)</button><button>Completed (12)</button></div>}>Deliverables Mapping List</DetailHeading>
            <div className="table-scroll"><table className="detail-table"><thead><tr><th>Deliverable Name</th><th>Due Date</th><th>Priority</th><th>Assigned User</th><th>Current Status</th></tr></thead><tbody>{deliverables.map((item) => <tr key={item.name}><td>{item.name}</td><td>{item.due}</td><td><span className={`badge ${item.priorityTone}`}>{item.priority}</span></td><td>{item.user}</td><td><span className={`badge ${item.statusTone}`}>{item.status}</span></td></tr>)}</tbody></table></div>
          </section>
        </div>

        <aside className="project-detail-side">
          <section className="card detail-card">
            <DetailHeading icon={Users}>Assigned Workspace Team</DetailHeading>
            <div className="team-list">{team.map((member) => <article key={member.name}><img src={member.image} alt={member.name} /><div><strong>{member.name}</strong><small>{member.role}</small></div><span>{member.tasks}</span></article>)}</div>
            <button className="manage-team-button"><UserPlus size={15} />Manage Assignments</button>
          </section>
          <section className="insight-card"><span>Operational Metric Snapshot</span><h2>Execution Resource Allocation</h2><div><article><small>Pending Actions</small><strong>6 Tasks</strong></article><article><small>Delayed Flags</small><strong>0 Blocked</strong></article></div></section>
        </aside>
      </div>
    </MainLayout>
  );
}
