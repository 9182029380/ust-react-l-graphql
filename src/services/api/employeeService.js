import { ApolloClient, InMemoryCache } from '@apollo/client';
import {
    GET_ALL_EMPLOYEES,
    SEARCH_EMPLOYEES
} from '../graphql/queries';
import {
    CREATE_EMPLOYEE,
    UPDATE_EMPLOYEE,
    DELETE_EMPLOYEE
} from '../graphql/mutations';

export class EmployeeService {
    constructor() {
        this.client = new ApolloClient({
            uri: 'http://localhost:4000/graphql',
            cache: new InMemoryCache(),
            defaultOptions: {
                watchQuery: {
                    fetchPolicy: 'network-only',
                },
                query: {
                    fetchPolicy: 'network-only',
                },
            },
        });
    }

    async getAllEmployees() {
        try {
            const { data } = await this.client.query({
                query: GET_ALL_EMPLOYEES,
                fetchPolicy: 'network-only'
            });
            return data.employees;
        } catch (error) {
            console.error('Error fetching employees:', error);
            throw new Error('Failed to fetch employees');
        }
    }

    async searchEmployees(searchTerm) {
        try {
            const { data } = await this.client.query({
                query: SEARCH_EMPLOYEES,
                variables: { searchTerm },
                fetchPolicy: 'network-only'
            });
            return data.searchEmployees;
        } catch (error) {
            console.error('Error searching employees:', error);
            throw new Error('Failed to search employees');
        }
    }

    async createEmployee(input) {
        try {
            const { data } = await this.client.mutate({
                mutation: CREATE_EMPLOYEE,
                variables: { input }
            });
            return data.createEmployee;
        } catch (error) {
            console.error('Error creating employee:', error);
            throw new Error('Failed to create employee');
        }
    }

    async updateEmployee(id, input) {
        try {
            const { data } = await this.client.mutate({
                mutation: UPDATE_EMPLOYEE,
                variables: { id, input }
            });
            return data.updateEmployee;
        } catch (error) {
            console.error('Error updating employee:', error);
            throw new Error('Failed to update employee');
        }
    }

    async deleteEmployee(id) {
        try {
            const { data } = await this.client.mutate({
                mutation: DELETE_EMPLOYEE,
                variables: { id }
            });
            return data.deleteEmployee;
        } catch (error) {
            console.error('Error deleting employee:', error);
            throw new Error('Failed to delete employee');
        }
    }
}