import { CalendarRange, User } from "lucide-react";

const deadlines = [
  { title: "Client Handoff Prototype v2", owner: "Marcus Vance", priority: "High Priority", tone: "danger", date: "May 31 (2 days)" },
  { title: "SaaS Infrastructure Architecture Code Review", owner: "Elena Rostova", priority: "Medium", tone: "warning", date: "June 04" },
  { title: "Tailwind CSS Component Mapping Document", owner: "Sarah J.", priority: "Low Priority", tone: "neutral", date: "June 08" },
];

export default function DeadlineWidget() {
  return (
    <section className="card deadline-card">
      <div className="section-heading">
        <div><h2>Upcoming Deadlines</h2><p>High priority calendar windows</p></div>
        <CalendarRange size={18} />
      </div>
      <div className="deadline-list">
        {deadlines.map((item) => (
          <article className="deadline-item" key={item.title}>
            <div><h3>{item.title}</h3><p><User size={12} />{item.owner}</p></div>
            <div className="deadline-meta"><span className={`badge ${item.tone}`}>{item.priority}</span><small>{item.date}</small></div>
          </article>
        ))}
      </div>
    </section>
  );
}
