import React from 'react';
import './Header.css';

const Header = ({ onAddEmployee }) => {
    return (
        <header className="header">
            <div className="header-content">
                <div className="header-left">
                    <div className="header-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                    </div>
                    <div className="header-text">
                        <h1>Employee Management System</h1>
                        <p>GraphQL Powered Application</p>
                    </div>
                </div>
                <button className="btn-primary" onClick={onAddEmployee}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Add Employee
                </button>
            </div>
        </header>
    );
};

export default Header;