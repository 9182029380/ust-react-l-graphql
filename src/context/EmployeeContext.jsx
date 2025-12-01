

import React, { createContext, useState, useContext, useEffect } from 'react';

const EmployeeContext = createContext();

export const useEmployees = () => {
    const context = useContext(EmployeeContext);
    if (!context) {
        throw new Error('useEmployees must be used within EmployeeProvider');
    }
    return context;
};

export const EmployeeProvider = ({ children }) => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const GRAPHQL_ENDPOINT = 'http://localhost:4000/graphql';

    // Helper function to make GraphQL requests
    const graphqlRequest = async (query, variables = {}) => {
        const response = await fetch(GRAPHQL_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                query,
                variables,
            }),
        });

        const result = await response.json();

        if (result.errors) {
            throw new Error(result.errors[0].message);
        }

        return result.data;
    };

    // Fetch all employees
    const fetchEmployees = async () => {
        setLoading(true);
        setError(null);
        try {
            const query = `
        query {
          employees {
            id
            firstName
            lastName
            email
            phone
            position
            department
            salary
            joinDate
            status
          }
        }
      `;

            const data = await graphqlRequest(query);
            setEmployees(data.employees);
        } catch (err) {
            console.error('Error fetching employees:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Search employees
    const searchEmployees = async (searchTerm) => {
        if (!searchTerm.trim()) {
            await fetchEmployees();
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const query = `
        query SearchEmployees($searchTerm: String!) {
          searchEmployees(searchTerm: $searchTerm) {
            id
            firstName
            lastName
            email
            phone
            position
            department
            salary
            joinDate
            status
          }
        }
      `;

            const data = await graphqlRequest(query, { searchTerm });
            setEmployees(data.searchEmployees);
        } catch (err) {
            console.error('Error searching employees:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Create employee
    const createEmployee = async (employeeData) => {
        setLoading(true);
        setError(null);
        try {
            const mutation = `
        mutation CreateEmployee($input: EmployeeInput!) {
          createEmployee(input: $input) {
            id
            firstName
            lastName
            email
            phone
            position
            department
            salary
            joinDate
            status
          }
        }
      `;

            await graphqlRequest(mutation, { input: employeeData });
            await fetchEmployees(); // Refresh the list
            return true;
        } catch (err) {
            console.error('Error creating employee:', err);
            setError(err.message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Update employee
    const updateEmployee = async (id, employeeData) => {
        setLoading(true);
        setError(null);
        try {
            const mutation = `
        mutation UpdateEmployee($id: ID!, $input: EmployeeInput!) {
          updateEmployee(id: $id, input: $input) {
            id
            firstName
            lastName
            email
            phone
            position
            department
            salary
            joinDate
            status
          }
        }
      `;

            await graphqlRequest(mutation, { id, input: employeeData });
            await fetchEmployees(); // Refresh the list
            return true;
        } catch (err) {
            console.error('Error updating employee:', err);
            setError(err.message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Delete employee
    const deleteEmployee = async (id) => {
        setLoading(true);
        setError(null);
        try {
            const mutation = `
        mutation DeleteEmployee($id: ID!) {
          deleteEmployee(id: $id)
        }
      `;

            await graphqlRequest(mutation, { id });
            await fetchEmployees(); // Refresh the list
            return true;
        } catch (err) {
            console.error('Error deleting employee:', err);
            setError(err.message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Initial fetch on mount
    useEffect(() => {
        fetchEmployees();
    }, []);

    const value = {
        employees,
        loading,
        error,
        fetchEmployees,
        searchEmployees,
        createEmployee,
        updateEmployee,
        deleteEmployee,
    };

    return (
        <EmployeeContext.Provider value={value}>
            {children}
        </EmployeeContext.Provider>
    );
};