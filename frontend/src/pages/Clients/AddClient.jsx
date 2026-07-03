import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ClientForm from "../../components/forms/ClientForm";
import MainLayout from "../../layouts/MainLayout";

export default function AddClient() {
  const navigate = useNavigate();
  const backToClients = () => navigate("/clients");

  return (
    <MainLayout section="Add New Client" breadcrumbs={["Clients", "Add New Client"]}>
      <div className="form-page">
        <div className="form-page-heading">
          <div className="page-heading">
            <h1>Add New Client Account</h1>
            <p>Configure core parameters, administrative endpoints, and organizational meta details.</p>
          </div>
          <button className="secondary-button" onClick={backToClients}><ArrowLeft size={16} />Back to Directory</button>
        </div>
        <ClientForm onCancel={backToClients} onSave={backToClients} />
      </div>
    </MainLayout>
  );
}
