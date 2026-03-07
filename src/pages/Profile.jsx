import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Edit2, Mail, Phone, MapPin, Briefcase, Calendar, Shield } from 'lucide-react';
import './Employees.css';

const Profile = () => {
    const { id = '1' } = useParams();

    // Mock employee data
    const employee = {
        id,
        firstName: 'Sarah',
        lastName: 'Jenkins',
        email: 'sarah.j@company.com',
        phone: '+1 (555) 123-4567',
        department: 'Product',
        role: 'Product Manager',
        joiningDate: 'Jan 15, 2023',
        status: 'Active',
        location: 'New York Office',
        manager: 'David Miller',
        skills: ['Agile', 'Jira', 'Product Strategy', 'UI/UX'],
    };

    return (
        <div className="employees-container placeholder-in">
            <div className="page-header slide-up delay-0">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Link to="/employees" className="btn-icon" style={{ background: 'white', border: '1px solid #CBD5E1' }}>
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h2>Employee Profile</h2>
                        <p>Detailed view of employee information.</p>
                    </div>
                </div>
                <Link to={`/employees/edit/${id}`} className="btn-primary">
                    <Edit2 size={18} /> Edit Profile
                </Link>
            </div>

            <div className="profile-header glass-card slide-up delay-1">
                <div className="profile-avatar-large">
                    {employee.firstName[0]}{employee.lastName[0]}
                </div>
                <div className="profile-title">
                    <h2>{employee.firstName} {employee.lastName}</h2>
                    <p><Briefcase size={18} /> {employee.role} at {employee.department}</p>
                    <div style={{ marginTop: '0.75rem' }}>
                        <span className={`badge ${employee.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>
                            <span className={`status-dot ${employee.status === 'Active' ? 'active' : 'inactive'}`}></span>
                            {employee.status}
                        </span>
                    </div>
                </div>
            </div>

            <div className="profile-grid slide-up delay-2">
                <div className="info-card glass-card">
                    <div className="info-section">
                        <h3><Mail size={18} /> Contact Information</h3>
                        <div className="info-list">
                            <div className="info-item">
                                <span className="info-label">Email Address</span>
                                <span className="info-value">{employee.email}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Phone Number</span>
                                <span className="info-value">{employee.phone}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Location</span>
                                <span className="info-value">{employee.location}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="info-card glass-card">
                    <div className="info-section">
                        <h3><Shield size={18} /> Employment Details</h3>
                        <div className="info-list" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div className="info-item">
                                <span className="info-label">Employee ID</span>
                                <span className="info-value">EMP-{employee.id.padStart(4, '0')}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Department</span>
                                <span className="info-value">{employee.department}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Job Role</span>
                                <span className="info-value">{employee.role}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Date of Joining</span>
                                <span className="info-value">{employee.joiningDate}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Reporting Manager</span>
                                <span className="info-value">{employee.manager}</span>
                            </div>
                        </div>
                    </div>

                    <div className="info-section" style={{ marginTop: '2rem' }}>
                        <h3><Calendar size={18} /> Skills & Expertise</h3>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                            {employee.skills.map((skill, idx) => (
                                <span key={idx} style={{
                                    background: '#F1F5F9',
                                    padding: '0.4rem 0.8rem',
                                    borderRadius: '20px',
                                    fontSize: '0.85rem',
                                    fontWeight: '500',
                                    color: 'var(--primary-navy)'
                                }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
