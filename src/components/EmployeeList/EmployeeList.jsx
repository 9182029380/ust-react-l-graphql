import React from 'react';
import { useEmployees } from '../../context/EmployeeContext';
import EmployeeTable from './EmployeeTable';
import './EmployeeList.css';

const EmployeeList = ({ employees, loading, onEdit }) => {
    const { deleteEmployee } = useEmployees();

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            await deleteEmployee(id);
        }
    };

    if (loading) {
        return (
            <div className="employee-list-container">
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Loading employees...</p>
                </div>
            </div>
        );
    }

    if (employees.length === 0) {
        return (
            <div className="employee-list-container">
                <div className="empty-state">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    <p>No employees found</p>
                </div>
            </div>
        );
    }

    return (
        <div className="employee-list-container">
            <EmployeeTable
                employees={employees}
                onEdit={onEdit}
                onDelete={handleDelete}
            />
        </div>
    );
};

export default EmployeeList;