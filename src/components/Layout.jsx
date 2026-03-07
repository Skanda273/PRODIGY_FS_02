import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, LogOut, Briefcase, Bell } from 'lucide-react';
import './Layout.css';

const Layout = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const getPageTitle = () => {
        if (location.pathname === '/dashboard') return 'Admin Dashboard';
        if (location.pathname === '/employees') return 'Employee Directory';
        if (location.pathname === '/employees/add') return 'Add New Employee';
        if (location.pathname.includes('/employees/edit')) return 'Edit Employee';
        if (location.pathname.includes('/employees/')) return 'Employee Profile';
        return 'HR Management';
    }

    return (
        <div className="layout-container">
            {/* Sidebar */}
            <aside className="sidebar pt-6">
                <div className="sidebar-brand">
                    <div className="brand-logo">
                        <Briefcase size={28} className="text-white" />
                    </div>
                    <h2>HR Sync</h2>
                </div>
                <nav className="sidebar-nav">
                    <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                        <LayoutDashboard className="nav-icon" size={20} /> Dashboard
                    </NavLink>
                    <NavLink to="/employees" end className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                        <Users className="nav-icon" size={20} /> Employee List
                    </NavLink>
                    <NavLink to="/employees/add" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                        <UserPlus className="nav-icon" size={20} /> Add Employee
                    </NavLink>
                </nav>
                <div className="sidebar-footer">
                    <button className="logout-btn" onClick={() => navigate('/login')}>
                        <LogOut className="nav-icon" size={20} /> Secure Logout
                    </button>
                </div>
            </aside>

            {/* Main Content Layer */}
            <div className="main-wrapper">
                <header className="topbar glass-card hover-none">
                    <div className="topbar-content flex-between">
                        <div>
                            <h1 className="page-title">{getPageTitle()}</h1>
                            <p className="page-subtitle">Manage your organization's workforce efficiently</p>
                        </div>

                        <div className="topbar-actions">
                            <button className="icon-btn">
                                <Bell size={20} />
                                <span className="notification-dot"></span>
                            </button>
                            <div className="admin-profile">
                                <div className="admin-info">
                                    <span className="admin-name">Admin User</span>
                                    <span className="badge badge-active">HR Dept</span>
                                </div>
                                <div className="admin-avatar">AD</div>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="content-area slide-up">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
