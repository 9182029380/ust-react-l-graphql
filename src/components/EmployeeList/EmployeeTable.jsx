import React from 'react';
import { formatCurrency, formatDate, getInitials } from '../../utils/helpers';

const EmployeeTable = ({ employees, onEdit, onDelete }) => {
    return (
        <div className="table-wrapper">
            <table className="employee-table">
                <thead>
                <tr>
                    <th>Employee</th>
                    <th>Contact</th>
                    <th>Position</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Join Date</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {employees.map((employee) => (
                    <tr key={employee.id}>
                        <td>
                            <div className="employee-info">
                                <div className="employee-avatar">
                                    {getInitials(employee.firstName, employee.lastName)}
                                </div>
                                <div className="employee-name">
                                    {employee.firstName} {employee.lastName}
                                </div>
                            </div>
                        </td>
                        <td>
                            <div className="contact-info">
                                <div className="contact-item">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <rect x="2" y="4" width="20" height="16" rx="2" />
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                    </svg>
                                    {employee.email}
                                </div>
                                <div className="contact-item">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                    {employee.phone}
                                </div>
                            </div>
                        </td>
                        <td>{employee.position}</td>
                        <td>
                <span className="department-badge">
                  {employee.department}
                </span>
                        </td>
                        <td className="salary-cell">{formatCurrency(employee.salary)}</td>
                        <td>{formatDate(employee.joinDate)}</td>
                        <td>
                            <div className="action-buttons">
                                <button
                                    className="btn-icon btn-edit"
                                    onClick={() => onEdit(employee)}
                                    title="Edit"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                                    </svg>
                                </button>
                                <button
                                    className="btn-icon btn-delete"
                                    onClick={() => onDelete(employee.id)}
                                    title="Delete"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path d="M3 6h18" />
                                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                    </svg>
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default EmployeeTable;