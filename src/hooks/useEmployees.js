import { useQuery, useMutation } from '@apollo/client';
import { GET_ALL_EMPLOYEES, SEARCH_EMPLOYEES } from '../services/graphql/queries';
import { CREATE_EMPLOYEE, UPDATE_EMPLOYEE, DELETE_EMPLOYEE } from '../services/graphql/mutations';

export const useEmployees = () => {
    // Query for all employees
    const { data, loading, error, refetch } = useQuery(GET_ALL_EMPLOYEES);

    // Mutations
    const [createEmployeeMutation] = useMutation(CREATE_EMPLOYEE, {
        refetchQueries: [{ query: GET_ALL_EMPLOYEES }],
    });

    const [updateEmployeeMutation] = useMutation(UPDATE_EMPLOYEE, {
        refetchQueries: [{ query: GET_ALL_EMPLOYEES }],
    });

    const [deleteEmployeeMutation] = useMutation(DELETE_EMPLOYEE, {
        refetchQueries: [{ query: GET_ALL_EMPLOYEES }],
    });

    return {
        employees: data?.employees || [],
        loading,
        error,
        refetch,
        createEmployee: async (input) => {
            try {
                const result = await createEmployeeMutation({ variables: { input } });
                return result.data.createEmployee;
            } catch (err) {
                console.error('Error creating employee:', err);
                throw err;
            }
        },
        updateEmployee: async (id, input) => {
            try {
                const result = await updateEmployeeMutation({ variables: { id, input } });
                return result.data.updateEmployee;
            } catch (err) {
                console.error('Error updating employee:', err);
                throw err;
            }
        },
        deleteEmployee: async (id) => {
            try {
                const result = await deleteEmployeeMutation({ variables: { id } });
                return result.data.deleteEmployee;
            } catch (err) {
                console.error('Error deleting employee:', err);
                throw err;
            }
        },
    };
};