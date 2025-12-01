import React from 'react';
import './StatsCard.css';

const StatsCard = ({ title, value, icon, color }) => {
    const getIcon = () => {
        switch (icon) {
            case 'users':
                return (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                );
            case 'briefcase':
                return (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                );
            case 'dollar':
                return (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <line x1="12" y1="1" x2="12" y2="23" />
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                );
            default:
                return null;
        }
    };

    return (
        <div className={`stats-card stats-card-${color}`}>
            <div className="stats-card-content">
                <div className="stats-card-info">
                    <p className="stats-card-title">{title}</p>
                    <p className="stats-card-value">{value}</p>
                </div>
                <div className={`stats-card-icon stats-card-icon-${color}`}>
                    {getIcon()}
                </div>
            </div>
        </div>
    );
};

export default StatsCard;