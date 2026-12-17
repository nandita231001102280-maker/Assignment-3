import { useState } from "react";

const empty = { name: "", id: "", department: "", gender: "", phone: "", localAddress: "", permanentAddress: "" };

export default function EmployeeForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(editing ?? empty);
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
    if (Object.values(data).some((v) => !v)) return setError("Please fill in all fields.");
    if (!/^\d{10}$/.test(data.phone)) return setError("Phone number must be 10 digits.");
    const message = onSave(data);
    setError(message);
    if (!message) setForm(empty);
  }

  const input = (name, label) => (
    <input name={name} aria-label={label} placeholder={label} value={form[name]} onChange={change} />
  );

  return (
    <form onSubmit={submit}>
      {input("name", "Name")}
      {input("id", "Employee ID")}
      {input("department", "Department")}
      <select name="gender" aria-label="Gender" value={form.gender} onChange={change}>
        <option value="">Select gender</option>
        <option>Female</option>
        <option>Male</option>
        <option>Other</option>
      </select>
      {input("phone", "Phone number")}
      {input("localAddress", "Local address")}
      {input("permanentAddress", "Permanent address")}
      <button type="submit">{editing ? "Update employee" : "Add employee"}</button>
      {editing && <button type="button" onClick={onCancel}>Cancel</button>}
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}
