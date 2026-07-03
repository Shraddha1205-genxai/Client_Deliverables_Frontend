import { ArrowLeft, Briefcase, Mail, Phone, ShieldCheck, UserCheck } from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

const fallbackUser = {
  id: "001",
  fullName: "Sarah Jenkins",
  email: "sarah.jenkins@delivertrack.com",
  mobile: "+1 (555) 019-2834",
  employeeId: "EMP-2026-8941",
  department: "Product Infrastructure",
  username: "sarah.jenkins",
  role: "Project Manager",
  status: "Active",
  access: "Admin",
};

export default function UserDetails() {
  const { userId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const user = state?.user || fallbackUser;

  return (
    <MainLayout section={`User ${userId}`} breadcrumbs={["Users", user.fullName]}>
      <div className="page-heading">
        <div>
          <h1>{user.fullName}</h1>
          <p>Review profile access, account credentials, and role assignment details for this workspace user.</p>
        </div>
        <button className="secondary-button" onClick={() => navigate("/users")}><ArrowLeft size={16} />Back to Users</button>
      </div>

      <section className="card client-table-card">
        <div className="detail-grid">
          <article className="detail-card">
            <header className="detail-section-heading"><UserCheck size={17} /><h2>Profile Overview</h2></header>
            <div className="detail-item"><strong>Email</strong><span><Mail size={16} />{user.email}</span></div>
            <div className="detail-item"><strong>Mobile</strong><span><Phone size={16} />{user.mobile}</span></div>
            <div className="detail-item"><strong>Department</strong><span>{user.department}</span></div>
            <div className="detail-item"><strong>Employee ID</strong><span>{user.employeeId}</span></div>
          </article>

          <article className="detail-card">
            <header className="detail-section-heading"><ShieldCheck size={17} /><h2>Account Information</h2></header>
            <div className="detail-item"><strong>Username</strong><span>{user.username}</span></div>
            <div className="detail-item"><strong>Role</strong><span>{user.role}</span></div>
            <div className="detail-item"><strong>Access Level</strong><span>{user.access || "Standard"}</span></div>
            <div className="detail-item"><strong>Status</strong><span className={`status-pill ${user.status === "Active" ? "success" : user.status === "Pending" ? "warning" : "neutral"}`}><i />{user.status}</span></div>
          </article>

          <article className="detail-card full-width">
            <header className="detail-section-heading"><Briefcase size={17} /><h2>Assigned Projects</h2></header>
            <ul className="detail-list">
              <li><strong>SaaS Infrastructure Migration</strong><small>Project Manager</small></li>
              <li><strong>UI/UX Component Library</strong><small>Stakeholder Support</small></li>
              <li><strong>Brand Strategy Framework</strong><small>Review Lead</small></li>
            </ul>
          </article>
        </div>
      </section>
    </MainLayout>
  );
}
