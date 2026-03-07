import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Plus, Edit2, Trash2, Eye } from 'lucide-react';
import './Employees.css';

const EmployeeList = () => {
    // Mock data
    const employees = [
        { id: 1, name: 'Sarah Jenkins', email: 'sarah.j@company.com', role: 'Product Manager', department: 'Product', status: 'Active' },
        { id: 2, name: 'Michael Chen', email: 'm.chen@company.com', role: 'Senior Developer', department: 'Engineering', status: 'Active' },
        { id: 3, name: 'Emily Davis', email: 'emily.d@company.com', role: 'UX Designer', department: 'Design', status: 'On Leave' },
        { id: 4, name: 'Robert Wilson', email: 'r.wilson@company.com', role: 'DevOps Engineer', department: 'Engineering', status: 'Active' },
        { id: 5, name: 'Amanda Taylor', email: 'a.taylor@company.com', role: 'HR Specialist', department: 'HR', status: 'Active' },
    ];

    return (
        <div className="employees-container placeholder-in">
            <div className="page-header slide-up delay-0">
                <div>
                    <h2>Employee Directory</h2>
                    <p>Manage your workforce, view profiles, and update information.</p>
                </div>
                <Link to="/employees/add" className="btn-primary">
                    <Plus size={18} />
                    <span>Add Employee</span>
                </Link>
            </div>

            <div className="glass-card slide-up delay-1">
                <div className="controls-bar">
                    <div className="search-wrapper">
                        <Search className="search-icon" size={18} />
                        <input type="text" className="search-input" placeholder="Search employees by name, role, or email..." />
                    </div>
                    <div className="filter-wrapper">
                        <select className="filter-select">
                            <option value="">Department</option>
                            <option value="Product">Product</option>
                            <option value="Engineering">Engineering</option>
                            <option value="Design">Design</option>
                            <option value="HR">HR</option>
                        </select>
                        <select className="filter-select">
                            <option value="">Status</option>
                            <option value="Active">Active</option>
                            <option value="On Leave">On Leave</option>
                        </select>
                    </div>
                </div>

                <div className="table-container">
                    <table className="employees-table">
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Role</th>
                                <th>Department</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.map((emp) => (
                                <tr key={emp.id}>
                                    <td>
                                        <div className="employee-cell">
                                            <div className="employee-avatar">
                                                {emp.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div className="employee-details">
                                                <span className="employee-name">{emp.name}</span>
                                                <span className="employee-email">{emp.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{emp.role}</td>
                                    <td>{emp.department}</td>
                                    <td>
                                        <span className={`badge ${emp.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>
                                            <span className={`status-dot ${emp.status === 'Active' ? 'active' : 'inactive'}`}></span>
                                            {emp.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="action-buttons">
                                            <Link to={`/employees/${emp.id}`} className="btn-icon view" title="View Profile">
                                                <Eye size={18} />
                                            </Link>
                                            <Link to={`/employees/edit/${emp.id}`} className="btn-icon edit" title="Edit Employee">
                                                <Edit2 size={18} />
                                            </Link>
                                            <button className="btn-icon delete" title="Delete Employee">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="pagination">
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Showing 1 to 5 of 452 employees</span>
                    <div className="page-numbers">
                        <button className="btn-secondary" style={{ padding: '0.4rem 0.8rem', marginRight: '0.5rem' }}>Previous</button>
                        <button className="page-btn active">1</button>
                        <button className="page-btn">2</button>
                        <button className="page-btn">3</button>
                        <button className="page-btn">...</button>
                        <button className="btn-secondary" style={{ padding: '0.4rem 0.8rem', marginLeft: '0.5rem' }}>Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeList;
