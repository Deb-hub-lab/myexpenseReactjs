import React from 'react';
import type { Employee } from '../data';

interface Props {
  employee: Employee | null;
}

const EmployeeDetails: React.FC<Props> = ({ employee }) => {
  if (!employee) {
    return <div className="details-panel">Select an employee to view details</div>;
  }

  return (
    <div className="details-panel">
      <h2><u>Employee Details</u></h2>
      <p><strong>Name:</strong> {employee.name}</p>
      <p><strong>Position:</strong> {employee.position}</p>
      <p><strong>Department:</strong> {employee.department}</p>
    </div>
  );
};

export default EmployeeDetails;
