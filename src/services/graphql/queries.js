import { gql } from '@apollo/client';

export const GET_ALL_EMPLOYEES = gql`
  query GetAllEmployees {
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
      createdAt
      updatedAt
    }
  }
`;

export const GET_EMPLOYEE = gql`
  query GetEmployee($id: ID!) {
    employee(id: $id) {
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
      createdAt
      updatedAt
    }
  }
`;

export const SEARCH_EMPLOYEES = gql`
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

export const GET_STATISTICS = gql`
  query GetStatistics {
    statistics {
      totalEmployees
      totalDepartments
      averageSalary
      departments
    }
  }
`;
