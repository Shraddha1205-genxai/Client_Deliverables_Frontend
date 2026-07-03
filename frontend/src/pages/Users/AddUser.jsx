import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import UserForm from "../../components/forms/UserForm";

export default function AddUser() {
  const navigate = useNavigate();
  const backToUsers = () => navigate("/users");

  return (
    <MainLayout section="Add User" breadcrumbs={["Users", "Add User"]}>
      <div className="form-page">
        <div className="form-page-heading">
          <div className="page-heading">
            <h1>Create New User</h1>
            <p>Provision user access and assign appropriate role permissions for the workspace.</p>
          </div>
          <button className="secondary-button" onClick={backToUsers}><ArrowLeft size={16} />Back to Users</button>
        </div>
        <UserForm onCancel={backToUsers} onSave={backToUsers} />
      </div>
    </MainLayout>
  );
}
