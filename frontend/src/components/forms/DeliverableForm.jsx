import { FileText, UploadCloud, X } from "lucide-react";
import { useState } from "react";

export default function DeliverableForm({ project, onCancel, onSave }) {
  const [values, setValues] = useState({
    title: "",
    client: project.client,
    project: project.title,
    assignee: "Sarah Jenkins (PM)",
    priority: "Medium",
    dueDate: "",
    description: "",
  });
  const [attachment, setAttachment] = useState("project_brief_v1.pdf");
  const update = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));

  return (
    <form className="card deliverable-form" onSubmit={(event) => { event.preventDefault(); onSave(values); }}>
      <section className="deliverable-form-section">
        <label className="deliverable-field full"><span>Deliverable Title <b>*</b></span><input name="title" value={values.title} onChange={update} placeholder="e.g., Final UI Mockups for Dashboard" required /></label>
        <div className="deliverable-form-grid">
          <label className="deliverable-field"><span>Client <b>*</b></span><select name="client" value={values.client} onChange={update} required><option>Acme Corporation</option><option>Nexus Labs LLC</option><option>Vanguard Tech</option><option>Horizon Studio</option></select></label>
          <label className="deliverable-field"><span>Associated Project <b>*</b></span><select name="project" value={values.project} onChange={update} required><option>{project.title}</option><option>SaaS Infrastructure Migration</option><option>UI/UX Component Library</option><option>Brand Strategy Framework</option></select></label>
          <label className="deliverable-field"><span>Assigned To</span><select name="assignee" value={values.assignee} onChange={update}><option>Sarah Jenkins (PM)</option><option>Marcus Vance (Backend)</option><option>Elena Rostova (Designer)</option><option>Unassigned</option></select></label>
          <div className="deliverable-pair">
            <label className="deliverable-field"><span>Priority</span><select name="priority" value={values.priority} onChange={update}><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></label>
            <label className="deliverable-field"><span>Due Date <b>*</b></span><input type="date" name="dueDate" value={values.dueDate} onChange={update} required /></label>
          </div>
        </div>
      </section>

      <section className="deliverable-form-section">
        <label className="deliverable-field full"><span>Description</span><textarea name="description" value={values.description} onChange={update} rows="5" placeholder="Outline the scope, technical specifications, and success criteria for this deliverable..." /></label>
        <div className="attachment-section">
          <span>Attachments & Supporting Docs</span>
          <label className="upload-area"><UploadCloud size={25} /><strong>Click to upload or drag and drop</strong><small>PDF, PNG, JPG, or DOCX (Max 10MB)</small><input type="file" accept=".pdf,.png,.jpg,.jpeg,.docx" onChange={(event) => setAttachment(event.target.files[0]?.name || attachment)} /></label>
          {attachment && <div className="attachment-chip"><FileText size={16} /><span>{attachment}</span><button type="button" aria-label="Remove attachment" onClick={() => setAttachment("")}><X size={14} /></button></div>}
        </div>
      </section>

      <footer className="deliverable-form-actions"><button type="button" className="draft-button" onClick={() => onSave(values)}>Save as Draft</button><button type="submit" className="primary-button">Create Deliverable</button></footer>
    </form>
  );
}
