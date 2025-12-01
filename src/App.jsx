import React from 'react';
import { EmployeeProvider } from './context/EmployeeContext';
import Dashboard from './components/Dashboard/Dashboard';
import './App.css';

function App() {
    return (
        <EmployeeProvider>
            <div className="App">
                <Dashboard />
            </div>
        </EmployeeProvider>
    );
}

export default App;