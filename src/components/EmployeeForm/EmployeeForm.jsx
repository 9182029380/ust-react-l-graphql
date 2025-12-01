import React, { useState, useEffect } from 'react';
import { useEmployees } from '../../context/EmployeeContext';
import { DEPARTMENTS } from '../../utils/constants';
import { validateEmail, validatePhone } from '../../utils/helpers';
import './EmployeeForm.css';

const EmployeeForm = ({ employee, onClose }) => {
    const { createEmployee, updateEmployee } = useEmployees();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        position: '',
        department: '',
        salary: '',
        joinDate: ''
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (employee) {
            setFormData({
                firstName: employee.firstName,
                lastName: employee.lastName,
                email: employee.email,
                phone: employee.phone,
                position: employee.position,
                department: employee.department,
                salary: employee.salary.toString(),
                joinDate: employee.joinDate
            });
        } else {
            setFormData(prev => ({
                ...prev,
                joinDate: new Date().toISOString().split('T')[0]
            }));
        }
    }, [employee]);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = 'First name is required';
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = 'Last name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone is required';
        } else if (!validatePhone(formData.phone)) {
            newErrors.phone = 'Invalid phone format';
        }

        if (!formData.position.trim()) {
            newErrors.position = 'Position is required';
        }

        if (!formData.department) {
            newErrors.department = 'Department is required';
        }

        if (!formData.salary || formData.salary <= 0) {
            newErrors.salary = 'Valid salary is required';
        }

        if (!formData.joinDate) {
            newErrors.joinDate = 'Join date is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateForm()) {
            return;
        }

        const employeeData = {
            ...formData,
            salary: parseInt(formData.salary)
        };

        let success;
        if (employee) {
            success = await updateEmployee(employee.id, employeeData);
        } else {
            success = await createEmployee(employeeData);
        }

        if (success) {
            onClose();
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    return (
        <div className="employee-form">
            <h2>{employee ? 'Edit Employee' : 'Add New Employee'}</h2>

            <div className="form-grid">
                <div className="form-group">
                    <label>First Name *</label>
                    <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={errors.firstName ? 'error' : ''}
                    />
                    {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                </div>

                <div className="form-group">
                    <label>Last Name *</label>
                    <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={errors.lastName ? 'error' : ''}
                    />
                    {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                </div>

                <div className="form-group">
                    <label>Email *</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                    <label>Phone *</label>
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={errors.phone ? 'error' : ''}
                    />
                    {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>

                <div className="form-group">
                    <label>Position *</label>
                    <input
                        type="text"
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        className={errors.position ? 'error' : ''}
                    />
                    {errors.position && <span className="error-message">{errors.position}</span>}
                </div>

                <div className="form-group">
                    <label>Department *</label>
                    <select
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        className={errors.department ? 'error' : ''}
                    >
                        <option value="">Select Department</option>
                        {DEPARTMENTS.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                        ))}
                    </select>
                    {errors.department && <span className="error-message">{errors.department}</span>}
                </div>

                <div className="form-group">
                    <label>Salary *</label>
                    <input
                        type="number"
                        name="salary"
                        value={formData.salary}
                        onChange={handleChange}
                        className={errors.salary ? 'error' : ''}
                    />
                    {errors.salary && <span className="error-message">{errors.salary}</span>}
                </div>

                <div className="form-group">
                    <label>Join Date *</label>
                    <input
                        type="date"
                        name="joinDate"
                        value={formData.joinDate}
                        onChange={handleChange}
                        className={errors.joinDate ? 'error' : ''}
                    />
                    {errors.joinDate && <span className="error-message">{errors.joinDate}</span>}
                </div>
            </div>

            <div className="form-actions">
                <button className="btn-secondary" onClick={onClose}>
                    Cancel
                </button>
                <button className="btn-primary" onClick={handleSubmit}>
                    {employee ? 'Update' : 'Create'}
                </button>
            </div>
        </div>
    );
};

export default EmployeeForm;