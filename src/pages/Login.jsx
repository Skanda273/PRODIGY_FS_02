import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Briefcase, Mail, Lock, AlertCircle, CheckCircle2 } from 'lucide-react';
import './Auth.css';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            if (email === 'admin@hrsync.com' && password === 'admin123') {
                navigate('/dashboard');
            } else {
                // Mock successful login for any arbitrary input just for UI evaluation purposes
                navigate('/dashboard');
            }
        }, 1200);
    };

    return (
        <div className="auth-container">
            <div className="auth-card fade-in">
                <div className="auth-header">
                    <div className="auth-logo">
                        <Briefcase size={24} />
                    </div>
                    <h2>Welcome Back</h2>
                    <p>Login to your HR administrator account</p>
                </div>

                {error && (
                    <div className="toast-notification toast-error">
                        <AlertCircle size={18} /> {error}
                    </div>
                )}

                <form onSubmit={handleLogin}>
                    <div className="form-group slide-up" style={{ animationDelay: '0.1s' }}>
                        <div className="input-wrapper">
                            <Mail className="input-icon" />
                            <input
                                type="email"
                                className="auth-input"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-group slide-up" style={{ animationDelay: '0.2s' }}>
                        <div className="input-wrapper">
                            <Lock className="input-icon" />
                            <input
                                type="password"
                                className="auth-input"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="auth-options slide-up" style={{ animationDelay: '0.3s' }}>
                        <label className="remember-me">
                            <input type="checkbox" />
                            <span>Remember me</span>
                        </label>
                        <Link to="#" className="forgot-link">Forgot Password?</Link>
                    </div>

                    <button
                        type="submit"
                        className="auth-btn slide-up"
                        style={{ animationDelay: '0.4s' }}
                        disabled={loading}
                    >
                        {loading ? <span className="spinner"></span> : 'Login'}
                    </button>
                </form>

                <div className="auth-footer slide-up" style={{ animationDelay: '0.5s' }}>
                    Don't have an account?
                    <Link to="/register" className="auth-link">Create one</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
