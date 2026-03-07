import React from 'react';
import { Users, UserCheck, Briefcase, UserPlus, TrendingUp } from 'lucide-react';
import './Dashboard.css';

const AdminDashboard = () => {
    const stats = [
        { title: 'Total Employees', value: '452', icon: <Users />, trend: '+12%', color: 'blue' },
        { title: 'Active Employees', value: '438', icon: <UserCheck />, trend: '+8%', color: 'emerald' },
        { title: 'Departments', value: '12', icon: <Briefcase />, trend: 'Stable', color: 'purple' },
        { title: 'New Joiners', value: '34', icon: <UserPlus />, trend: '+24%', color: 'teal' },
    ];

    const recentActivity = [
        { user: 'Sarah Jenkins', action: 'updated profile', time: '2 hours ago', avatar: 'SJ' },
        { user: 'Michael Chen', action: 'added an employee', time: '4 hours ago', avatar: 'MC' },
        { user: 'Emily Davis', action: 'changed department', time: 'Yesterday', avatar: 'ED' },
        { user: 'System', action: 'generated payroll report', time: 'Yesterday', avatar: 'SY' },
    ];

    return (
        <div className="dashboard-container placeholder-in">
            {/* Stats Grid */}
            <div className="dashboard-grid">
                {stats.map((stat, index) => (
                    <div key={index} className={`stat-card glass-card slide-up delay-${index}`}>
                        <div className="stat-header">
                            <div className={`stat-icon bg-${stat.color}`}>
                                {stat.icon}
                            </div>
                            <span className="stat-trend">
                                {stat.trend.includes('+') ? <TrendingUp size={16} /> : null} {stat.trend}
                            </span>
                        </div>
                        <div className="stat-body">
                            <h3>{stat.value}</h3>
                            <p>{stat.title}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="dashboard-content">
                {/* Chart Section */}
                <div className="chart-section glass-card slide-up delay-4">
                    <div className="section-header">
                        <h3>Workforce Analytics</h3>
                        <select className="form-input" style={{ width: '150px', padding: '0.4rem' }}>
                            <option>This Year</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <div className="mock-chart">
                        {/* CSS-based mock bar chart */}
                        <div className="chart-bar" style={{ height: '40%' }}><span>Jan</span></div>
                        <div className="chart-bar" style={{ height: '55%' }}><span>Feb</span></div>
                        <div className="chart-bar" style={{ height: '45%' }}><span>Mar</span></div>
                        <div className="chart-bar" style={{ height: '70%' }}><span>Apr</span></div>
                        <div className="chart-bar" style={{ height: '60%' }}><span>May</span></div>
                        <div className="chart-bar" style={{ height: '85%' }}><span>Jun</span></div>
                        <div className="chart-bar" style={{ height: '75%' }}><span>Jul</span></div>
                        <div className="chart-bar" style={{ height: '90%' }}><span>Aug</span></div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="activity-section glass-card slide-up delay-5">
                    <div className="section-header">
                        <h3>Recent Activity</h3>
                        <button className="btn-secondary" style={{ padding: '0.4rem 1rem' }}>View All</button>
                    </div>
                    <div className="activity-list">
                        {recentActivity.map((activity, idx) => (
                            <div key={idx} className="activity-item">
                                <div className="activity-avatar">{activity.avatar}</div>
                                <div className="activity-details">
                                    <p><strong>{activity.user}</strong> {activity.action}</p>
                                    <span className="activity-time">{activity.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
