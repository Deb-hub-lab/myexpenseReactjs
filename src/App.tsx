import React, { useState } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import EmployeeTable from "./components/EmployeeTable";
import EmployeeDetails from "./components/EmployeeDetails";
import TransactionList from "./components/TransactionList";
import { employees as initialEmployees, type Employee } from "./data";
import Dashboard from "./components/Dashboard";

// New logo (colorful briefcase SVG) and cute user icon (SVG avatar)
const Logo = () => (
  <div className="logo" style={{ display: 'flex', alignItems: 'center', fontWeight: 700, fontSize: 20 }}>
    <span style={{ marginRight: 8 }}>
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="8" width="22" height="14" rx="4" fill="#4F8EF7"/>
        <rect x="3" y="8" width="22" height="7" rx="4" fill="#7FC7FF"/>
        <rect x="8" y="4" width="12" height="6" rx="2" fill="#FFD166"/>
        <rect x="8" y="4" width="12" height="3" rx="2" fill="#FFE699"/>
      </svg>
    </span>
    KANINI &nbsp;<Link to="/dashboard">
            <button className="menu-btn" style={{ width:"80px", borderRadius: "99999px", padding: "5px 5px" }}>Dashboard</button>
          </Link>

          
  </div>
);

const UserIcon = () => (
  <div className="user-icon" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <span style={{ fontSize: 22 }}>
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="13" cy="13" r="13" fill="#F7D6E0"/>
        <ellipse cx="13" cy="10.5" rx="5" ry="4.5" fill="#fff"/>
        <ellipse cx="13" cy="10.5" rx="3.2" ry="2.7" fill="#FFD166"/>
        <ellipse cx="13" cy="21" rx="7.5" ry="3" fill="#fff"/>
        <ellipse cx="13" cy="21" rx="5.5" ry="2.2" fill="#FFD166"/>
        <circle cx="11.5" cy="10.5" r="0.7" fill="#4F8EF7"/>
        <circle cx="14.5" cy="10.5" r="0.7" fill="#4F8EF7"/>
        <ellipse cx="13" cy="13.5" rx="1.2" ry="0.7" fill="#E29578"/>
      </svg>
    </span>
    <span style={{ fontWeight: 500, fontSize: 15 }}>Deb</span>
  </div>
);




const App: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);


  // Add Employee handler for menu
  const handleAddEmployee = () => {
    // Use a custom event to trigger add in EmployeeTable
    const event = new CustomEvent('add-employee');
    window.dispatchEvent(event);
  };

  return (
    <div className="app-container">
      <nav className="top-nav">
        <Logo />
        <div className="nav-actions">
          
          <Link to="/employees">
            <button className="menu-btn">Employee Details</button>
          </Link>
          <Link to="/transactions">
            <button className="menu-btn">Transaction Details</button>
          </Link>

            
          <UserIcon />
        </div>
      </nav>
      <Routes>
         <Route path="/" element={<Dashboard />} />          {/* default landing page */}
  <Route
    path="/employees"
    element={
      <>
        <h1>Employee Directory</h1>
        <div className="main-flex">
          <div className="table-section">
            <EmployeeTable
              employees={employees}
              setEmployees={setEmployees}
              setSelectedEmployee={setSelectedEmployee}
            />
          </div>
          <EmployeeDetails employee={selectedEmployee} />
        </div>
      </>
    }
  />
  <Route path="/transactions" element={<TransactionList />} />
  <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  );
};

export default App;