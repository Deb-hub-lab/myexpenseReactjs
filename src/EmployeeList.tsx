import React, { useState } from "react";
import { employees as initialEmployees, Employee } from "./data";
import EmployeeDetails from "./EmployeeDetails";

const EmployeeList: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editedEmployee, setEditedEmployee] = useState<Employee | null>(null);

  const handleEdit = (employee: Employee) => {
    setEditingId(employee.id);
    setEditedEmployee({ ...employee });
  };

  const handleSave = () => {
    if (editedEmployee) {
      setEmployees((prev) =>
        prev.map((emp) => (emp.id === editedEmployee.id ? editedEmployee : emp))
      );
      setEditingId(null);
      setEditedEmployee(null);
    }
  };

  const handleDelete = (id: number) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee List</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>ID</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Name</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Position</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Department</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{emp.id}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {editingId === emp.id ? (
                  <input
                    value={editedEmployee?.name || ""}
                    onChange={(e) =>
                      setEditedEmployee((prev) => prev && { ...prev, name: e.target.value })
                    }
                  />
                ) : (
                  <button style={{ border: "none", background: "none", color: "blue", cursor: "pointer" }}
                    onClick={() => setSelectedEmployee(emp)}>
                    {emp.name}
                  </button>
                )}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {editingId === emp.id ? (
                  <input
                    value={editedEmployee?.position || ""}
                    onChange={(e) =>
                      setEditedEmployee((prev) => prev && { ...prev, position: e.target.value })
                    }
                  />
                ) : (
                  emp.position
                )}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {editingId === emp.id ? (
                  <input
                    value={editedEmployee?.department || ""}
                    onChange={(e) =>
                      setEditedEmployee((prev) => prev && { ...prev, department: e.target.value })
                    }
                  />
                ) : (
                  emp.department
                )}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {editingId === emp.id ? (
                  <button onClick={handleSave}>💾</button>
                ) : (
                  <>
                    <button onClick={() => handleEdit(emp)}>✏️</button>
                    <button onClick={() => handleDelete(emp.id)}>🗑️</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedEmployee && <EmployeeDetails employee={selectedEmployee} />}
    </div>
  );
};

export default EmployeeList;