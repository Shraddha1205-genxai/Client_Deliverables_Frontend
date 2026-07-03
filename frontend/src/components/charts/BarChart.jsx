const rows = [
  { label: "Completed", value: 98, width: 66, tone: "success" },
  { label: "In Progress", value: 24, width: 28, tone: "primary" },
  { label: "Review & Approval Pending", value: 18, width: 18, tone: "warning" },
  { label: "Delayed Layouts", value: 8, width: 8, tone: "danger" },
];

export default function BarChart() {
  return (
    <section className="card chart-card">
      <div className="section-heading">
        <div><h2>Deliverables Status Matrix</h2><p>Macro view across pipeline segmentation channels</p></div>
        <div className="view-toggle"><button className="selected">Visual Bars</button><button>Tabular</button></div>
      </div>
      <div className="bar-list">
        {rows.map((row) => (
          <div className="bar-row" key={row.label}>
            <div className="bar-label">
              <span><i className={row.tone} />{row.label}</span>
              <strong>{row.value} Portal Deliverables</strong>
            </div>
            <div className="bar-track"><span className={row.tone} style={{ width: `${row.width}%` }} /></div>
          </div>
        ))}
      </div>
    </section>
  );
}
