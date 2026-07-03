import { ChevronLeft, ChevronRight, Download, MoreVertical, Plus, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

const users = [
  { id: 1, initials: "SJ", name: "Sarah Jenkins", email: "sarah.jenkins@delivertrack.com", role: "Project Manager", department: "Product Infrastructure", status: "Active", statusTone: "success" },
  { id: 2, initials: "MV", name: "Marcus Vance", email: "marcus.vance@delivertrack.com", role: "Senior Backend Architect", department: "Engineering", status: "Active", statusTone: "success" },
  { id: 3, initials: "ER", name: "Elena Rostova", email: "elena.rostova@delivertrack.com", role: "Design Lead", department: "UI Strategy", status: "Inactive", statusTone: "neutral" },
  { id: 4, initials: "AK", name: "Aaron Kim", email: "aaron.kim@delivertrack.com", role: "Client Success", department: "Customer Operations", status: "Pending", statusTone: "warning" },
];

export default function UserList() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState([]);

  const visibleUsers = useMemo(() => users.filter((user) => {
    const term = `${user.name} ${user.email} ${user.role} ${user.department}`.toLowerCase();
    return term.includes(query.toLowerCase());
  }), [query]);

  const toggleAll = () => setSelected(selected.length === visibleUsers.length ? [] : visibleUsers.map((user) => user.id));
  const toggleUser = (id) => setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  const exportCsv = () => {
    const rows = [["Name", "Email", "Role", "Department", "Status"], ...visibleUsers.map((user) => [user.name, user.email, user.role, user.department, user.status])];
    const blob = new Blob([rows.map((row) => row.join(",")).join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "users.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <MainLayout section="Users">
      <div className="page-heading">
        <h1>User Directory</h1>
        <p>Manage platform access, roles, and account details for team members and external stakeholders.</p>
      </div>

      <section className="card client-toolbar">
        <div className="client-toolbar-left">
          <label className="search-box client-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search users by name, email, role, or department..." /></label>
        </div>
        <div className="client-toolbar-actions">
          <button className="secondary-button" onClick={exportCsv}><Download size={16} />Export CSV</button>
          <span className="divider" />
          <button className="primary-button" onClick={() => navigate("/users/add")}><Plus size={17} />Add User</button>
        </div>
      </section>

      <section className="card client-table-card">
        <div className="table-scroll">
          <table className="client-table">
            <thead>
              <tr>
                <th><input type="checkbox" aria-label="Select all users" checked={visibleUsers.length > 0 && selected.length === visibleUsers.length} onChange={toggleAll} /></th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
                <th className="align-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleUsers.map((user) => (
                <tr key={user.id} onClick={() => navigate(`/users/${user.id}`, { state: { user } })} className="clickable-row">
                  <td><input type="checkbox" aria-label={`Select ${user.name}`} checked={selected.includes(user.id)} onClick={(event) => event.stopPropagation()} onChange={() => toggleUser(user.id)} /></td>
                  <td><div className="client-identity"><span className={`client-avatar ${user.statusTone}`}>{user.initials}</span><div><strong>{user.name}</strong><small>{user.email}</small></div></div></td>
                  <td>{user.role}</td>
                  <td>{user.department}</td>
                  <td><span className={`status-pill ${user.statusTone}`}><i />{user.status}</span></td>
                  <td className="align-right"><button className="icon-button" aria-label={`More actions for ${user.name}`} onClick={(event) => { event.stopPropagation(); navigate(`/users/${user.id}`, { state: { user } }); }}><MoreVertical size={17} /></button></td>
                </tr>
              ))}
              {!visibleUsers.length && <tr><td className="empty-table" colSpan="7">No users match your search.</td></tr>}
            </tbody>
          </table>
        </div>
        <footer className="table-footer">
          <span>Showing {visibleUsers.length ? 1 : 0} to {visibleUsers.length} of {visibleUsers.length} entries</span>
          <div className="pagination"><button disabled><ChevronLeft size={15} /></button><button className="current">1</button><button>2</button><button>3</button><button><ChevronRight size={15} /></button></div>
        </footer>
      </section>
    </MainLayout>
  );
}
