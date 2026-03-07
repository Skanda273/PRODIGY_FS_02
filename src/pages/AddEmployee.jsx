import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import './Employees.css';

const AddEmployee = () => {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock save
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
                        <h2>Add New Employee</h2>
                        <p>Enter the details to create a new employee profile.</p>
                    </div>
                </div>
            </div>

            <div className="form-container glass-card slide-up delay-1">
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">First Name</label>
                            <input type="text" className="form-input" placeholder="e.g. John" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Last Name</label>
                            <input type="text" className="form-input" placeholder="e.g. Doe" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input type="email" className="form-input" placeholder="john.doe@company.com" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Phone Number</label>
                            <input type="tel" className="form-input" placeholder="+1 (555) 000-0000" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Department</label>
                            <select className="form-input" required>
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
                            <input type="text" className="form-input" placeholder="e.g. Senior Developer" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Joining Date</label>
                            <input type="date" className="form-input" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Employment Status</label>
                            <select className="form-input">
                                <option value="Active">Active</option>
                                <option value="On Leave">On Leave</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-actions">
                        <Link to="/employees" className="btn-secondary">Cancel</Link>
                        <button type="submit" className="btn-primary">
                            <Save size={18} /> Save Employee
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddEmployee;
