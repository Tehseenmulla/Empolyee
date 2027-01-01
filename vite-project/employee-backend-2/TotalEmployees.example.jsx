// Yeh example component hai. Ise apne React project me
// Employee Portal ke andar (jaise src/pages/TotalEmployees.jsx) aur
// Admin Portal ke andar bhi (same file copy) use kar sakti hain.
// Dono jagah same API (http://localhost:5000/api/employees) call hoga,
// isliye data hamesha sync rahega.

import { useEffect, useState } from "react";

function TotalEmployees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/employees");
      const result = await res.json();

      if (result.success) {
        setEmployees(result.data);
      } else {
        setError("Data load nahi ho paya");
      }
    } catch (err) {
      setError("Backend se connect nahi ho pa raha. Server chalu hai?");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Total Employees ({employees.length})</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>Naam</th>
            <th>Email</th>
            <th>Department</th>
            <th>Position</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.position}</td>
              <td>{emp.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TotalEmployees;
