import React from "react";
import { Employee } from "./data";

type Props = {
  employee: Employee;
};

const EmployeeDetails: React.FC<Props> = ({ employee }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginTop: "10px" }}>
      <h3>{employee.name}'s Details</h3>
      <p><strong>Position:</strong> {employee.position}</p>
      <p><strong>Department:</strong> {employee.department}</p>
    </div>
  );
};

export default EmployeeDetails;