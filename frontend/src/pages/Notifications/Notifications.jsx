import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCheck,
  Clock,
  FileCheck2,
  MailOpen,
  MessageSquare,
  Paperclip,
  SlidersHorizontal,
  UserPlus,
  X,
} from "lucide-react";
import { useState } from "react";
import MainLayout from "../../layouts/MainLayout";

const initialUpdates = [
  { id: 1, icon: MessageSquare, text: <><strong>Marcus Vance</strong> left a comment on <b>DEL-8042 (API Authentication Layer Maps)</b></>, quote: '"I have successfully integrated the required encryption keys and finalized the mapping exports..."', meta: "Just now | SaaS Infrastructure Migration" },
  { id: 2, icon: UserPlus, text: <>You have been assigned as the primary verification owner for <strong>Database Schema Export</strong> by Elena Rostova.</>, meta: "2 hours ago | UI/UX Component Library" },
];

const alerts = [
  { icon: AlertTriangle, tone: "danger", tag: "Overdue", title: "API Authentication Layer Maps", project: "SaaS Infrastructure Migration", label: "Deadline Passed", date: "May 24, 2026" },
  { icon: Calendar, tone: "warning", tag: "Due in 4 Days", title: "Brand Style Guidelines v2 Submission", project: "Brand Strategy Framework", label: "Target Due Date", date: "June 02, 2026" },
];

export default function Notifications() {
  const [updates, setUpdates] = useState(initialUpdates);
  const [approval, setApproval] = useState("pending");

  return (
    <MainLayout section="Notifications">
      <header className="notification-page-heading">
        <div className="page-heading"><h1>Updates & Action Items</h1><p>Monitor priority deadline events, approval pathways, and task assignments.</p></div>
        <div><button className="secondary-button" onClick={() => setUpdates([])}><CheckCheck size={16} />Mark All as Read</button><button className="icon-secondary" aria-label="Notification settings"><SlidersHorizontal size={17} /></button></div>
      </header>

      <div className="notification-grid">
        <div className="notification-main">
          <section className="card notification-card">
            <header className="notification-card-heading"><span><MailOpen size={17} /><h2>Unread Activity Stream</h2></span><b>{updates.length} New Updates</b></header>
            <div className="update-list">{updates.map(({ icon: Icon, ...item }) => <article className="update-item" key={item.id}><span className="update-icon"><Icon size={17} /></span><div><p>{item.text}</p>{item.quote && <blockquote>{item.quote}</blockquote>}<small>{item.meta}</small></div><button aria-label="Dismiss notification" onClick={() => setUpdates((current) => current.filter((update) => update.id !== item.id))}><X size={15} /></button></article>)}{!updates.length && <div className="empty-notifications">You are all caught up.</div>}</div>
          </section>

          <section className="card notification-card">
            <header className="notification-card-heading"><span><Clock className="danger-text" size={17} /><h2>Critical Due Date Alerts</h2></span></header>
            <div className="alert-list">{alerts.map(({ icon: Icon, ...alert }) => <article className="alert-item" key={alert.title}><span className={`alert-icon ${alert.tone}`}><Icon size={17} /></span><div className="alert-copy"><span className={`badge ${alert.tone}`}>{alert.tag}</span><h3>{alert.title}</h3><p>Project: {alert.project}</p></div><div className="alert-date"><small>{alert.label}</small><strong className={alert.tone === "danger" ? "danger-text" : ""}>{alert.date}</strong></div><button className="secondary-button">View Task</button></article>)}</div>
          </section>
        </div>

        <aside className="notification-side">
          <section className="card approval-card">
            <header className="notification-card-heading"><span><FileCheck2 className="warning-text" size={17} /><h2>Approval Requests ({approval === "pending" ? 1 : 0})</h2></span><i /></header>
            {approval === "pending" ? <><p>The following deliverable components are awaiting your managerial validation and structural sign-off before archive progression.</p><article className="approval-request"><small>Acme Corporation</small><h3>API Authentication Layer Maps</h3><p>Submitted for programmatic review by <strong>Marcus Vance</strong>.</p><div><Paperclip size={14} />api_endpoints_schema_v2.pdf</div><footer><button onClick={() => setApproval("rejected")}>Reject / Revise</button><button onClick={() => setApproval("approved")}>Approve Sign-Off</button></footer></article></> : <div className={`approval-result ${approval}`}>Request {approval}.</div>}
            <button className="history-link">View Full Historical Ledger <ArrowRight size={13} /></button>
          </section>
          <section className="notification-summary"><span>Operational Analytics</span><h2>Weekly Notification Summary</h2><div><article><strong>14</strong><small>Resolved</small></article><article><strong>1</strong><small>Pending</small></article><article><strong>1</strong><small>Overdue</small></article></div></section>
        </aside>
      </div>
    </MainLayout>
  );
}
