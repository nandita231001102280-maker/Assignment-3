import { useState } from "react";
import EmployeeForm from "./components/EmployeeForm.jsx";
import EmployeeList from "./components/EmployeeList.jsx";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  // Returns an error message, or "" when saved
  function saveEmployee(emp) {
    const duplicate = employees.some((e) => e.id === emp.id && e.id !== editing?.id);
    if (duplicate) return "This Employee ID already exists.";
    if (editing) {
      setEmployees(employees.map((e) => (e.id === editing.id ? emp : e)));
      setEditing(null);
    } else {
      setEmployees([...employees, emp]);
    }
    return "";
  }

  function deleteEmployee(id) {
    if (!window.confirm("Delete this employee?")) return;
    setEmployees(employees.filter((e) => e.id !== id));
    if (editing?.id === id) setEditing(null);
  }

  const departments = ["All", ...new Set(employees.map((e) => e.department))];
  const selected = departments.includes(department) ? department : "All";
  const text = search.toLowerCase();
  const visible = employees.filter(
    (e) =>
      (selected === "All" || e.department === selected) &&
      (e.name.toLowerCase().includes(text) || e.id.toLowerCase().includes(text))
  );

  return (
    <main>
      <h1>Employee Directory</h1>
      <EmployeeForm
        key={editing?.id ?? "new"}
        editing={editing}
        onSave={saveEmployee}
        onCancel={() => setEditing(null)}
      />
      <div className="row">
        <input aria-label="Search" placeholder="Search by name or ID" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Department filter" value={selected} onChange={(e) => setDepartment(e.target.value)}>
          {departments.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>
      <p>Total employees: {employees.length} | Showing: {visible.length}</p>
      <EmployeeList employees={visible} onEdit={setEditing} onDelete={deleteEmployee} />
    </main>
  );
}
