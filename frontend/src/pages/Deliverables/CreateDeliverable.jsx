import { useLocation, useNavigate } from "react-router-dom";
import DeliverableForm from "../../components/forms/DeliverableForm";
import MainLayout from "../../layouts/MainLayout";

const fallbackProject = { client: "Acme Corporation", title: "SaaS Infrastructure Migration" };

export default function CreateDeliverable() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const project = { ...fallbackProject, ...state?.project };
  const returnPath = state?.projectId ? `/projects/${state.projectId}` : "/projects";
  const close = () => navigate(returnPath, { state: { project } });

  return (
    <MainLayout section="Add New Deliverable" breadcrumbs={["Deliverables", "Add New Deliverable"]}>
      <div className="deliverable-page">
        <header className="deliverable-page-heading"><div className="page-heading"><h1>Create New Deliverable</h1><p>Define task requirements, assign owners, and set execution deadlines.</p></div><button className="secondary-button" onClick={close}>Cancel</button></header>
        <DeliverableForm project={project} onCancel={close} onSave={close} />
      </div>
    </MainLayout>
  );
}
