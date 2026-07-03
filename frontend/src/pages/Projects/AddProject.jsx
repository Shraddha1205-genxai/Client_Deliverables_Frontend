import { Briefcase, FileText, Save } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

const initialValues = {
  title: "",
  client: "",
  status: "active",
  dueDate: "",
  progress: 0,
  description: "",
};

export default function AddProject() {
  const navigate = useNavigate();
  const [values, setValues] = useState(initialValues);

  const updateValue = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({
      ...current,
      [name]: name === "progress" ? Number(value) : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Project created", values);
    navigate("/projects");
  };

  return (
    <MainLayout section="Add Project" breadcrumbs={["Projects", "Add Project"]}>
      <div className="project-page-heading">
        <div className="page-heading">
          <h1>New Project</h1>
          <p>Complete the project details below and save to return to the project workspace.</p>
        </div>
      </div>

      <form className="card project-form" onSubmit={handleSubmit}>
        <section className="form-section">
          <header className="form-section-heading"><Briefcase size={17} /><h2>Project Information</h2></header>
          <div className="form-grid">
            <label className="form-field full"><span>Project Name <b>*</b></span><input name="title" value={values.title} onChange={updateValue} placeholder="e.g., New Platform Launch" required /></label>
            <label className="form-field full"><span>Client Name <b>*</b></span><input name="client" value={values.client} onChange={updateValue} placeholder="e.g., Acme Corporation" required /></label>
            <label className="form-field"><span>Status</span><select name="status" value={values.status} onChange={updateValue}><option value="active">Active</option><option value="review">Under Review</option><option value="completed">Completed</option><option value="delayed">Delayed</option></select></label>
            <label className="form-field"><span>Target Due Date</span><input type="date" name="dueDate" value={values.dueDate} onChange={updateValue} /></label>
            <label className="form-field"><span>Progress</span><input type="range" name="progress" min="0" max="100" value={values.progress} onChange={updateValue} /></label>
          </div>
        </section>

        <section className="form-section">
          <header className="form-section-heading"><FileText size={17} /><h2>Description</h2></header>
          <label className="form-field full"><span>Project Summary</span><textarea name="description" value={values.description} onChange={updateValue} rows="5" placeholder="Describe the project scope, goals, and key deliverables." /></label>
        </section>

        <footer className="form-actions">
          <button type="button" className="secondary-button form-button" onClick={() => navigate("/projects")}>Cancel</button>
          <button type="submit" className="primary-button form-button"><Save size={16} />Create Project</button>
        </footer>
      </form>
    </MainLayout>
  );
}
