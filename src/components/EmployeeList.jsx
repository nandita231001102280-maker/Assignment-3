export default function EmployeeList({ employees, onEdit, onDelete }) {
  if (employees.length === 0) return <p>No employees to show.</p>;

  return (
    <div className="list">
      {employees.map((e) => (
        <article key={e.id}>
          <h2>{e.name}</h2>
          <p>ID: {e.id}</p>
          <p>Department: {e.department}</p>
          <p>Gender: {e.gender}</p>
          <p>Phone: {e.phone}</p>
          <p>Local address: {e.localAddress}</p>
          <p>Permanent address: {e.permanentAddress}</p>
          <button onClick={() => onEdit(e)}>Edit</button>
          <button onClick={() => onDelete(e.id)}>Delete</button>
        </article>
      ))}
    </div>
  );
}
