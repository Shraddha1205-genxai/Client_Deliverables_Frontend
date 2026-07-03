import {
  BarChart3,
  Bell,
  Calendar,
  CheckSquare,
  ChevronsLeft,
  ChevronsRight,
  ChevronRight,
  ChevronDown,
  FolderKanban,
  Layers,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  Settings,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/" },
  { label: "Clients", icon: Users, to: "/clients" },
  { label: "Users", icon: Users, to: "/users" },
  { label: "Projects", icon: FolderKanban, to: "/projects" },
  { label: "Deliverables", icon: CheckSquare, to: "/deliverables" },
  { label: "Calendar", icon: Calendar },
];

function NavigationLink({ item, onClick }) {
  const Icon = item.icon;
  if (item.to) {
    return (
      <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} end={item.to === "/"} to={item.to} onClick={onClick}>
        <Icon size={17} />
        <span>{item.label}</span>
      </NavLink>
    );
  }

  return (
    <button className="nav-link" onClick={onClick}>
      <Icon size={17} />
      <span>{item.label}</span>
    </button>
  );
}

export default function MainLayout({ children, section, breadcrumbs }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => localStorage.getItem("sidebarCollapsed") === "true");

  const toggleSidebar = () => {
    setSidebarCollapsed((current) => {
      localStorage.setItem("sidebarCollapsed", String(!current));
      return !current;
    });
  };

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="sidebar-overlay" aria-label="Close menu" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""} ${sidebarCollapsed ? "collapsed" : ""}`}>
        <div>
          <div className="brand">
            <span className="brand-icon"><Layers size={20} /></span>
            <strong className="brand-name">DeliverTrack</strong>
            <button className="collapse-button" aria-label={sidebarCollapsed ? "Expand navigation" : "Collapse navigation"} title={sidebarCollapsed ? "Expand navigation" : "Collapse navigation"} onClick={toggleSidebar}>
              {sidebarCollapsed ? <ChevronsRight size={17} /> : <ChevronsLeft size={17} />}
            </button>
            <button className="mobile-close" aria-label="Close menu" onClick={() => setSidebarOpen(false)}><X size={20} /></button>
          </div>
          <nav className="navigation">
            {navigation.map((item) => <NavigationLink key={item.label} item={item} onClick={() => setSidebarOpen(false)} />)}
          </nav>
        </div>
        <div className="sidebar-footer">
          <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/notifications" onClick={() => setSidebarOpen(false)}>
            <Bell size={17} /><span>Notifications</span><span className="notification-count">3</span>
          </NavLink>
          <button className="nav-link"><Settings size={17} /><span>Settings</span></button>
        </div>
      </aside>

      <div className="main-wrapper">
        <header className="topbar">
          <button className="menu-button" aria-label="Open menu" onClick={() => setSidebarOpen(true)}><Menu size={21} /></button>
          {section ? (
            <div className="breadcrumb">
              <span>Portal</span>
              {(breadcrumbs || [section]).map((crumb, index, items) => (
                <span className="breadcrumb-part" key={crumb}>
                  <ChevronRight size={14} />
                  {index === items.length - 1 ? <strong>{crumb}</strong> : <span>{crumb}</span>}
                </span>
              ))}
            </div>
          ) : (
            <label className="search-box">
              <Search size={16} />
              <input type="search" placeholder="Search deliverables, projects, clients..." />
            </label>
          )}
          <div className="header-actions">
            {section ? <NavLink className="header-bell" aria-label="Notifications" to="/notifications"><Bell size={20} /><i /></NavLink> : <button className="primary-button"><Plus size={17} /><span>Quick Add</span></button>}
            <span className="divider" />
            <button className="profile">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Sarah Jenkins" />
              <span className="profile-copy"><strong>Sarah Jenkins</strong><small>Project Manager</small></span>
              {!section && <ChevronDown size={15} />}
            </button>
          </div>
        </header>
        <main className="dashboard-content">{children}</main>
      </div>
    </div>
  );
}
