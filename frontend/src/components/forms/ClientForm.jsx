import { Briefcase, Globe, Mail, Phone, UserCheck } from "lucide-react";
import { useState } from "react";

const initialValues = {
  clientName: "",
  contactPerson: "",
  email: "",
  phone: "",
  website: "",
  industry: "",
  overview: "",
};

function Field({ label, required, icon: Icon, children }) {
  return (
    <label className="form-field">
      <span>{label}{required && <b>*</b>}</span>
      <span className={Icon ? "input-with-icon" : ""}>
        {Icon && <Icon size={16} />}
        {children}
      </span>
    </label>
  );
}

export default function ClientForm({ onCancel, onSave }) {
  const [values, setValues] = useState(initialValues);
  const update = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    onSave(values);
  };

  return (
    <form className="card client-form" onSubmit={submit}>
      <section className="form-section">
        <header className="form-section-heading"><UserCheck size={17} /><h2>Account Identity & Primary Contact</h2></header>
        <div className="form-grid">
          <Field label="Client Name" required><input name="clientName" value={values.clientName} onChange={update} placeholder="e.g., Acme Corporation" required /></Field>
          <Field label="Contact Person"><input name="contactPerson" value={values.contactPerson} onChange={update} placeholder="e.g., John Doe" /></Field>
          <Field label="Email Address" required icon={Mail}><input type="email" name="email" value={values.email} onChange={update} placeholder="e.g., communications@acme.com" required /></Field>
          <Field label="Phone Number" icon={Phone}><input type="tel" name="phone" value={values.phone} onChange={update} placeholder="e.g., +1 (555) 019-2834" /></Field>
        </div>
      </section>

      <section className="form-section">
        <header className="form-section-heading"><Briefcase size={17} /><h2>Company Details</h2></header>
        <div className="form-grid">
          <Field label="Corporate Website" icon={Globe}><input type="url" name="website" value={values.website} onChange={update} placeholder="e.g., https://www.acme.com" /></Field>
          <Field label="Industry Sector">
            <select name="industry" value={values.industry} onChange={update}>
              <option value="" disabled>Select industry profile...</option>
              <option value="technology">Technology / SaaS</option>
              <option value="finance">Finance & Banking</option>
              <option value="healthcare">Healthcare & Lifesciences</option>
              <option value="ecommerce">E-Commerce & Retail</option>
            </select>
          </Field>
          <Field label="Corporate Overview & Billing Details">
            <textarea name="overview" value={values.overview} onChange={update} rows="4" placeholder="Input operational notes, localized billing configurations, internal structural entities, or baseline corporate documentation specifications..." />
          </Field>
        </div>
      </section>

      <footer className="form-actions">
        <button type="button" className="secondary-button form-button" onClick={onCancel}>Cancel</button>
        <button type="submit" className="primary-button form-button">Save Client Record</button>
      </footer>
    </form>
  );
}
