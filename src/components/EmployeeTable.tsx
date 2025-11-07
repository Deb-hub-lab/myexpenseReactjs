import React, { useState } from "react";
import type { Employee } from "../data";

interface Props {
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
  setSelectedEmployee: React.Dispatch<React.SetStateAction<Employee | null>>;
}

const EmployeeTable: React.FC<Props> = ({ employees, setEmployees, setSelectedEmployee }) => {
  const [filter, setFilter] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [sortBy, setSortBy] = useState<"name" | "department">("name");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editedEmployee, setEditedEmployee] = useState<Employee | null>(null);

  // --- Pagination ---
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 6;

  // --- Add a new employee ---
  const handleAdd = () => {
    const newId = Math.max(0, ...employees.map((e) => e.id)) + 1;
    const newEmployee: Employee = { id: newId, name: "", position: "", department: "" };
    setEditedEmployee(newEmployee);
    setEditingId(newId);
    setCurrentPage(Math.ceil((employees.length + 1) / rowsPerPage)); // move to last page
  };

  // --- Edit ---
  const handleEditClick = (emp: Employee) => {
    setEditingId(emp.id);
    setEditedEmployee({ ...emp });
  };

  // --- Input change ---
  const handleInputChange = (field: keyof Employee, value: string) => {
    if (editedEmployee) setEditedEmployee({ ...editedEmployee, [field]: value });
  };

  // --- Save ---
  const handleSave = () => {
    if (!editedEmployee) return;

    if (!editedEmployee.name.trim() || !editedEmployee.position.trim() || !editedEmployee.department.trim()) {
      alert("All fields are required");
      return;
    }

    const exists = employees.some((e) => e.id === editedEmployee.id);
    if (exists) {
      setEmployees(employees.map((e) => (e.id === editedEmployee.id ? editedEmployee : e)));
    } else {
      setEmployees([...employees, editedEmployee]);
    }

    setEditingId(null);
    setEditedEmployee(null);
  };

  // --- Delete ---
  const handleDelete = (id: number) => {
    setEmployees(employees.filter((e) => e.id !== id));
    setSelectedEmployee(null);
    if (editingId === id) {
      setEditingId(null);
      setEditedEmployee(null);
    }
  };

  // --- Filter ---
  const filteredEmployees = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(filter.toLowerCase()) ||
      e.position.toLowerCase().includes(filter.toLowerCase()) ||
      e.department.toLowerCase().includes(filter.toLowerCase())
  );

  // --- Sort ---
  const sortedEmployees = [...filteredEmployees].sort((a, b) => {
    if (sortBy === "name") return sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    return sortAsc ? a.department.localeCompare(b.department) : b.department.localeCompare(a.department);
  });

  // --- Pagination slicing ---
  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentEmployees = sortedEmployees.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(sortedEmployees.length / rowsPerPage);

  return (
    <div style={{ width: "100%" }}>
      {/* Search & Add */}
      <div style={{ display: "flex", marginBottom: 12 }}>
        <input
          type="text"
          placeholder="Search Employee..."
          value={filter}
          onChange={(e) => { setFilter(e.target.value); setCurrentPage(1); }} // reset to first page on search
          style={{ minWidth: 220, marginBottom: 8 }}
        />
        <button onClick={handleAdd} style={{ marginBottom: 8, marginLeft: 12 }}>
          <span style={{ verticalAlign: 'middle', marginRight: 4 }}>
            {/* Add icon */}
            <svg width="16" height="16" fill="#43b06e" viewBox="0 0 20 20"><path d="M10 5v10m5-5H5" stroke="#43b06e" strokeWidth="2" strokeLinecap="round"/></svg>
          </span>
          Add Employee
        </button>
      </div>

<div
  style={{
    width: "100%",
    border: "1px solid #ccc",  // Outer border
    borderRadius: 4,
    overflow: "hidden",        // Ensures rounded corners
  }}
></div>
      {/* Table */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th
              onClick={() => { if (sortBy === "name") setSortAsc(!sortAsc); else { setSortBy("name"); setSortAsc(true); } }}
              style={{ cursor: "pointer", textAlign: "left", padding: 8 }}
            >
              Name {sortBy === "name" ? (sortAsc ? "▲" : "▼") : ""}
            </th>
            <th>Position</th>
            <th
              onClick={() => { if (sortBy === "department") setSortAsc(!sortAsc); else { setSortBy("department"); setSortAsc(true); } }}
              style={{ cursor: "pointer", textAlign: "left", padding: 8 }}
            >
              Department {sortBy === "department" ? (sortAsc ? "▲" : "▼") : ""}
            </th>
            <th style={{ minWidth: 120 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentEmployees.map((emp) => (
            <tr key={emp.id}>
              {editingId === emp.id ? (
                <>
                  <td>
                    <input
                      value={editedEmployee?.name || ""}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Name"
                    />
                  </td>
                  <td>
                    <input
                      value={editedEmployee?.position || ""}
                      onChange={(e) => handleInputChange("position", e.target.value)}
                      placeholder="Position"
                    />
                  </td>
                  <td>
                    <input
                      value={editedEmployee?.department || ""}
                      onChange={(e) => handleInputChange("department", e.target.value)}
                      placeholder="Department"
                    />
                  </td>
                  <td style={{ display: "flex", gap: 8 }}>
                    <button onClick={handleSave}>💾 Save</button>
                    <button onClick={() => { setEditingId(null); setEditedEmployee(null); }}>❌ Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td>
                    <button
                      style={{ background: "none", border: "none", color: "blue", cursor: "pointer" }}
                      onClick={() => setSelectedEmployee(emp)}
                    >
                      {emp.name}
                    </button>
                  </td>
                  <td>{emp.position}</td>
                  <td>{emp.department}</td>
                  <td style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => handleEditClick(emp)}>✏️ Edit</button>
                    <button onClick={() => handleDelete(emp.id)}>🗑️ Delete</button>
                  </td>
                </>
              )}
            </tr>
          ))}

          {/* Add mode row */}
          {editingId && !employees.some((e) => e.id === editingId) && editedEmployee && (
            <tr key={editingId}>
              <td>
                <input
                  value={editedEmployee.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="Name"
                />
              </td>
              <td>
                <input
                  value={editedEmployee.position}
                  onChange={(e) => handleInputChange("position", e.target.value)}
                  placeholder="Position"
                />
              </td>
              <td>
                <input
                  value={editedEmployee.department}
                  onChange={(e) => handleInputChange("department", e.target.value)}
                  placeholder="Department"
                />
              </td>
              <td style={{ display: "flex", gap: 8 }}>
                <button onClick={handleSave}>💾 Save</button>
                <button onClick={() => { setEditingId(null); setEditedEmployee(null); }}>❌ Cancel</button>
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ marginTop: 12, textAlign: "left" }}>
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            style={{ marginRight: 4 }}
          >
            ◀ Prev
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            style={{ marginLeft: 4 }}
          >
            Next ▶
          </button>
        </div>
      )}
    </div>
  );
};

export default EmployeeTable;
