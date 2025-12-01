export const DEPARTMENTS = [
    'Engineering',
    'Product',
    'Design',
    'Marketing',
    'Sales',
    'HR',
    'Finance'
];

export const STATUS = {
    ACTIVE: 'active',
    INACTIVE: 'inactive'
};

export const VALIDATION_RULES = {
    firstName: {
        required: true,
        minLength: 2,
        maxLength: 50
    },
    lastName: {
        required: true,
        minLength: 2,
        maxLength: 50
    },
    email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    phone: {
        required: true,
        pattern: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/
    },
    salary: {
        required: true,
        min: 0
    }
};