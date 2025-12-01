import React, { useState } from 'react';
import { useEmployees } from '../../context/EmployeeContext';
import Header from '../Header/Header';
import StatsCard from '../StatsCard/StatsCard';
import SearchBar from '../SearchBar/SearchBar';
import EmployeeList from '../EmployeeList/EmployeeList';
import EmployeeForm from '../EmployeeForm/EmployeeForm';
import Modal from '../Modal/Modal';
import './Dashboard.css';

const Dashboard = () => {
    const { employees, loading, searchEmployees } = useEmployees();
    const [showModal, setShowModal] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState(null);

    const handleAddEmployee = () => {
        setEditingEmployee(null);
        setShowModal(true);
    };

    const handleEditEmployee = (employee) => {
        setEditingEmployee(employee);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingEmployee(null);
    };

    const handleSearch = (searchTerm) => {
        searchEmployees(searchTerm);
    };

    const stats = {
        totalEmployees: employees.length,
        departments: new Set(employees.map(e => e.department)).size,
        averageSalary: employees.length
            ? Math.round(employees.reduce((sum, e) => sum + e.salary, 0) / employees.length)
            : 0
    };

    return (
        <div className="dashboard">
            <Header onAddEmployee={handleAddEmployee} />

            <div className="dashboard-content">
                <SearchBar onSearch={handleSearch} />

                <div className="stats-grid">
                    <StatsCard
                        title="Total Employees"
                        value={stats.totalEmployees}
                        icon="users"
                        color="blue"
                    />
                    <StatsCard
                        title="Departments"
                        value={stats.departments}
                        icon="briefcase"
                        color="green"
                    />
                    <StatsCard
                        title="Avg Salary"
                        value={`$${stats.averageSalary.toLocaleString()}`}
                        icon="dollar"
                        color="purple"
                    />
                </div>

                <EmployeeList
                    employees={employees}
                    loading={loading}
                    onEdit={handleEditEmployee}
                />
            </div>

            {showModal && (
                <Modal onClose={handleCloseModal}>
                    <EmployeeForm
                        employee={editingEmployee}
                        onClose={handleCloseModal}
                    />
                </Modal>
            )}
        </div>
    );
};
export default Dashboard;