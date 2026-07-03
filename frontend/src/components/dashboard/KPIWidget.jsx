export default function KPIWidget({ title, value, icon: Icon, tone, badge, description, progress }) {
  return (
    <article className="card kpi-card">
      <div className="kpi-heading">
        <span>{title}</span>
        <span className={`icon-box ${tone}`}><Icon size={17} /></span>
      </div>
      <div className="kpi-value-row">
        <strong>{value}</strong>
        {badge && <span className={`badge ${tone}`}>{badge}</span>}
      </div>
      {description && <p className={`kpi-description ${tone === "danger" ? "danger-text" : ""}`}>{description}</p>}
      {progress !== undefined && <div className="progress-track"><span className={tone} style={{ width: `${progress}%` }} /></div>}
    </article>
  );
}
