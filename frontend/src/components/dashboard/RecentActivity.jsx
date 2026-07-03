import { FilePlus2, MessageSquare, RefreshCw } from "lucide-react";

const activities = [
  { icon: FilePlus2, tone: "primary", title: "New Asset Formulated:", text: " Wireframe Asset Package Uploaded for Client Review Workspace", author: "By Sarah Jenkins", time: "12 mins ago" },
  { icon: RefreshCw, tone: "warning", title: "Pipeline State Mutation:", text: " High-fidelity prototype design file shifted to Under Review status block.", author: "Automated Workflow Engine", time: "1 hr ago" },
  { icon: MessageSquare, tone: "neutral", title: "Feedback Appended:", text: ' "Please update the typography scale to ensure the canvas matching standard criteria is accessible."', author: "By Client Admin Account", time: "4 hrs ago" },
];

export default function RecentActivity() {
  return (
    <section className="card activity-card">
      <div className="section-heading"><div><h2>Recent Tracking Activities</h2><p>Live configuration updates log</p></div></div>
      <div className="timeline">
        {activities.map(({ icon: Icon, ...item }) => (
          <article className="timeline-item" key={item.title}>
            <span className={`timeline-icon ${item.tone}`}><Icon size={16} /></span>
            <div><p><strong>{item.title}</strong>{item.text}</p><small>{item.author}</small></div>
            <time>{item.time}</time>
          </article>
        ))}
      </div>
    </section>
  );
}
