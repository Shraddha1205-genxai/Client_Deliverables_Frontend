import { Briefcase, Lock, Mail, ShieldCheck, Smartphone, User } from "lucide-react";
import { useState } from "react";

const initialValues = {
  fullName: "",
  email: "",
  mobile: "",
  employeeId: "",
  department: "",
  username: "",
  password: "",
  confirmPassword: "",
  role: "project_manager",
  status: "active",
};

export default function UserForm({ onCancel, onSave }) {
  const [values, setValues] = useState(initialValues);

  const updateValue = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const submit = (event) => {
    event.preventDefault();
    onSave(values);
  };

  return (
    <form className="card project-form" onSubmit={submit}>
      <section className="form-section">
        <header className="form-section-heading"><User size={17} /><h2>Personal Information</h2></header>
        <div className="form-grid">
          <label className="form-field full"><span>Full Name <b>*</b></span><input name="fullName" value={values.fullName} onChange={updateValue} placeholder="e.g., John Doe" required /></label>
          <label className="form-field full"><span>Email Address <b>*</b></span><input type="email" name="email" value={values.email} onChange={updateValue} placeholder="e.g., john.doe@company.com" required /></label>
          <label className="form-field"><span>Mobile Number</span><input type="tel" name="mobile" value={values.mobile} onChange={updateValue} placeholder="e.g., +1 (555) 000-0000" /></label>
          <label className="form-field"><span>Employee ID</span><input name="employeeId" value={values.employeeId} onChange={updateValue} placeholder="e.g., EMP-2026-8941" /></label>
          <label className="form-field full"><span>Department</span><input name="department" value={values.department} onChange={updateValue} placeholder="e.g., Product Infrastructure" /></label>
        </div>
      </section>

      <section className="form-section">
        <header className="form-section-heading"><ShieldCheck size={17} /><h2>Account Credentials</h2></header>
        <div className="form-grid">
          <label className="form-field full"><span>Username <b>*</b></span><input name="username" value={values.username} onChange={updateValue} placeholder="e.g., johndoe_admin" required /></label>
          <label className="form-field"><span>Password <b>*</b></span><input type="password" name="password" value={values.password} onChange={updateValue} placeholder="Enter password" required /></label>
          <label className="form-field"><span>Confirm Password <b>*</b></span><input type="password" name="confirmPassword" value={values.confirmPassword} onChange={updateValue} placeholder="Confirm password" required /></label>
          <label className="form-field"><span>Role <b>*</b></span>
            <select name="role" value={values.role} onChange={updateValue} required>
              <option value="admin">Admin</option>
              <option value="project_manager">Project Manager</option>
              <option value="team_member">Team Member</option>
              <option value="client_viewer">Client Viewer</option>
            </select>
          </label>
          <label className="form-field"><span>Status</span>
            <select name="status" value={values.status} onChange={updateValue}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </label>
        </div>
      </section>

      <section className="form-section">
        <header className="form-section-heading"><Briefcase size={17} /><h2>Additional Details</h2></header>
        <div className="form-grid">
          <label className="form-field full"><span>Summary</span><textarea name="summary" value={values.summary || ""} onChange={updateValue} rows="4" placeholder="Optional project access notes, user context, or onboarding details." /></label>
        </div>
      </section>

      <footer className="form-actions">
        <button type="button" className="secondary-button form-button" onClick={onCancel}>Cancel</button>
        <button type="submit" className="primary-button form-button"><Lock size={16} />Create User</button>
      </footer>
    </form>
  );
}
