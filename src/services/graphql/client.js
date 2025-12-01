export class GraphQLClient {
    constructor() {
        this.employees = [
            {
                id: '1',
                firstName: 'John',
                lastName: 'Doe',
                email: 'john.doe@company.com',
                phone: '+1-555-0101',
                position: 'Senior Developer',
                department: 'Engineering',
                salary: 95000,
                joinDate: '2022-01-15',
                status: 'active'
            },
            {
                id: '2',
                firstName: 'Jane',
                lastName: 'Smith',
                email: 'jane.smith@company.com',
                phone: '+1-555-0102',
                position: 'Product Manager',
                department: 'Product',
                salary: 105000,
                joinDate: '2021-06-20',
                status: 'active'
            },
            {
                id: '3',
                firstName: 'Mike',
                lastName: 'Johnson',
                email: 'mike.j@company.com',
                phone: '+1-555-0103',
                position: 'UX Designer',
                department: 'Design',
                salary: 85000,
                joinDate: '2023-03-10',
                status: 'active'
            }
        ];
        this.nextId = 4;
    }

    async query(queryString, variables = {}) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 300));

        if (queryString.includes('getAllEmployees')) {
            return { data: { employees: this.employees } };
        }

        if (queryString.includes('getEmployee')) {
            const employee = this.employees.find(e => e.id === variables.id);
            return { data: { employee } };
        }

        if (queryString.includes('searchEmployees')) {
            const search = variables.searchTerm.toLowerCase();
            const filtered = this.employees.filter(e =>
                e.firstName.toLowerCase().includes(search) ||
                e.lastName.toLowerCase().includes(search) ||
                e.email.toLowerCase().includes(search) ||
                e.department.toLowerCase().includes(search)
            );
            return { data: { employees: filtered } };
        }

        return { data: null };
    }

    async mutate(mutationString, variables = {}) {
        await new Promise(resolve => setTimeout(resolve, 300));

        if (mutationString.includes('createEmployee')) {
            const newEmployee = {
                id: String(this.nextId++),
                ...variables.input,
                status: 'active'
            };
            this.employees.push(newEmployee);
            return { data: { createEmployee: newEmployee } };
        }

        if (mutationString.includes('updateEmployee')) {
            const index = this.employees.findIndex(e => e.id === variables.id);
            if (index !== -1) {
                this.employees[index] = { ...this.employees[index], ...variables.input };
                return { data: { updateEmployee: this.employees[index] } };
            }
        }

        if (mutationString.includes('deleteEmployee')) {
            const index = this.employees.findIndex(e => e.id === variables.id);
            if (index !== -1) {
                this.employees.splice(index, 1);
                return { data: { deleteEmployee: true } };
            }
        }

        return { data: null };
    }
}