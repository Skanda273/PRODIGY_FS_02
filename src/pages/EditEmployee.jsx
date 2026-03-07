import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import './Employees.css';

const EditEmployee = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Mock data based on ID
    const [formData, setFormData] = useState({
        firstName: 'Sarah',
        lastName: 'Jenkins',
        email: 'sarah.j@company.com',
        phone: '+1 (555) 123-4567',
        department: 'Product',
        role: 'Product Manager',
        joiningDate: '2023-01-15',
        status: 'Active'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock update
        navigate('/employees');
    };

    return (
        <div className="employees-container placeholder-in">
            <div className="page-header slide-up delay-0">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Link to="/employees" className="btn-icon" style={{ background: 'white', border: '1px solid #CBD5E1' }}>
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h2>Edit Employee</h2>
                        <p>Update information for employee #{id}</p>
                    </div>
                </div>
            </div>

            <div className="form-container glass-card slide-up delay-1">
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">First Name</label>
                            <input type="text" className="form-input" name="firstName" value={formData.firstName} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Last Name</label>
                            <input type="text" className="form-input" name="lastName" value={formData.lastName} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input type="email" className="form-input" name="email" value={formData.email} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Phone Number</label>
                            <input type="tel" className="form-input" name="phone" value={formData.phone} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Department</label>
                            <select className="form-input" name="department" value={formData.department} onChange={handleChange} required>
                                <option value="">Select Department</option>
                                <option value="Engineering">Engineering</option>
                                <option value="Product">Product</option>
                                <option value="Design">Design</option>
                                <option value="HR">HR</option>
                                <option value="Sales">Sales</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Job Role</label>
                            <input type="text" className="form-input" name="role" value={formData.role} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Joining Date</label>
                            <input type="date" className="form-input" name="joiningDate" value={formData.joiningDate} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Employment Status</label>
                            <select className="form-input" name="status" value={formData.status} onChange={handleChange}>
                                <option value="Active">Active</option>
                                <option value="On Leave">On Leave</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-actions">
                        <Link to="/employees" className="btn-secondary">Cancel</Link>
                        <button type="submit" className="btn-primary">
                            <Save size={18} /> Update Employee
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditEmployee;
