import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Briefcase, AlertCircle, CheckCircle2 } from 'lucide-react';
import './Auth.css';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const getPwdStrength = (pwd) => {
        if (pwd.length === 0) return '';
        if (pwd.length < 6) return 'strength-weak';
        if (pwd.length < 10) return 'strength-fair';
        return 'strength-good';
    };

    const handleRegister = (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
            setError('Please fill in all fields');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        // Simulate API registration
        setTimeout(() => {
            setLoading(false);
            setSuccess('Registration successful! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        }, 1500);
    };

    return (
        <div className="auth-container">
            <div className="auth-card fade-in">
                <div className="auth-header">
                    <div className="auth-logo">
                        <Briefcase size={24} />
                    </div>
                    <h2>Create Account</h2>
                    <p>Join HR Sync and manage your team</p>
                </div>

                {error && (
                    <div className="toast-notification toast-error">
                        <AlertCircle size={18} /> {error}
                    </div>
                )}

                {success && (
                    <div className="toast-notification toast-success">
                        <CheckCircle2 size={18} /> {success}
                    </div>
                )}

                <form onSubmit={handleRegister}>
                    <div className="form-group slide-up" style={{ animationDelay: '0.1s' }}>
                        <div className="input-wrapper">
                            <User className="input-icon" />
                            <input
                                type="text"
                                className="auth-input"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="form-group slide-up" style={{ animationDelay: '0.2s' }}>
                        <div className="input-wrapper">
                            <Mail className="input-icon" />
                            <input
                                type="email"
                                className="auth-input"
                                placeholder="Work Email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="form-group slide-up" style={{ animationDelay: '0.3s' }}>
                        <div className="input-wrapper">
                            <Lock className="input-icon" />
                            <input
                                type="password"
                                className="auth-input"
                                placeholder="Create Password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                        {formData.password && (
                            <div className={`pwd-strength ${getPwdStrength(formData.password)}`}>
                                <div className="pwd-bar"></div>
                                <div className="pwd-bar"></div>
                                <div className="pwd-bar"></div>
                            </div>
                        )}
                    </div>

                    <div className="form-group slide-up" style={{ animationDelay: '0.4s' }}>
                        <div className="input-wrapper">
                            <Lock className="input-icon" />
                            <input
                                type="password"
                                className="auth-input"
                                placeholder="Confirm Password"
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="auth-btn slide-up"
                        style={{ animationDelay: '0.5s', marginTop: '1rem' }}
                        disabled={loading}
                    >
                        {loading ? <span className="spinner"></span> : 'Register Account'}
                    </button>
                </form>

                <div className="auth-footer slide-up" style={{ animationDelay: '0.6s' }}>
                    Already have an account?
                    <Link to="/login" className="auth-link">Sign in</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
