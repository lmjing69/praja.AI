import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import './Header.css';

interface NavItem {
    id: string;
    label: string;
    icon?: string;
    path?: string; // Add optional path for mapping
}

interface HeaderProps {
    navItems: NavItem[];
}

// Map nav IDs to paths
const NAV_PATHS: Record<string, string> = {
    'grievance': '/',
    'map': '/map',
    'dashboard': '/dashboard'
};

export const Header: React.FC<HeaderProps> = ({ navItems }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Hide Header on Auth Pages
    if (['/login', '/signup'].includes(location.pathname)) {
        return null;
    }

    // Determine active tab based on current path
    const getActiveTab = () => {
        const path = location.pathname;
        if (path === '/') return 'grievance';
        if (path === '/map') return 'map';
        if (path === '/dashboard') return 'dashboard';
        return '';
    };

    const activeTab = getActiveTab();

    const handleNavClick = (itemId: string) => {
        const path = NAV_PATHS[itemId];
        if (path) navigate(path);
    };

    // Filter nav items based on role
    const filteredNavItems = navItems.filter(item => {
        if (!user) return false;
        if (user.role === 'admin') {
            return ['dashboard', 'map'].includes(item.id);
        }
        // Citizen
        return ['grievance', 'map'].includes(item.id);
    });

    return (
        <header className="header">
            <div className="header-content">
                <div className="header-brand">
                    <span className="header-logo">🧠</span>
                    <div>
                        <h1 className="header-title">Praja.AI</h1>
                        <p className="header-subtitle">Citizen Intelligence</p>
                    </div>
                </div>

                <nav className="header-nav">
                    {filteredNavItems.map((item) => (
                        <button
                            key={item.id}
                            className={`header-nav-link ${activeTab === item.id ? 'active' : ''}`}
                            onClick={() => handleNavClick(item.id)}
                        >
                            {item.icon && <span>{item.icon}</span>}
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="header-user">
                    <span className="user-avatar">{user?.avatar || '👤'}</span>
                    <div className="user-info">
                        <span className="user-name">{user?.name}</span>
                        <button onClick={logout} className="logout-btn">Log Out</button>
                    </div>
                </div>
            </div>
        </header>
    );
};
