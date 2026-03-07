import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Users, ShieldCheck, BarChart3, Briefcase } from 'lucide-react';
import './Landing.css';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-page">
            {/* Navigation */}
            <nav className="landing-nav glass-card fade-in">
                <div className="nav-brand">
                    <Briefcase className="brand-icon" size={28} />
                    <h2>HR Sync</h2>
                </div>
                <div className="nav-actions">
                    <button className="btn-secondary" onClick={() => navigate('/login')}>Login</button>
                    <button className="btn-primary" onClick={() => navigate('/register')}>Get Started</button>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="hero-section">
                <div className="hero-content slide-up">
                    <div className="badge-wrapper">
                        <span className="badge badge-active">✨ New: AI-Powered Analytics</span>
                    </div>
                    <h1>Smart Workforce Management for Modern Organizations</h1>
                    <p>
                        Streamline your HR processes, automate employee tracking, and make data-driven decisions with our premium enterprise HR management platform.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn-primary btn-lg" onClick={() => navigate('/register')}>
                            Start Free Trial <ArrowRight size={20} />
                        </button>
                        <button className="btn-secondary btn-lg" onClick={() => navigate('/login')}>
                            Book a Demo
                        </button>
                    </div>
                </div>

                {/* Hero Visuals */}
                <div className="hero-visual fade-in">
                    <div className="glass-card mockup-card">
                        <div className="mockup-header">
                            <div className="dots">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                            </div>
                        </div>
                        <div className="mockup-body">
                            <div className="skeleton-bar title"></div>
                            <div className="skeleton-bar subtitle"></div>
                            <div className="dashboard-grid mock-grid">
                                <div className="mock-stat"></div>
                                <div className="mock-stat"></div>
                                <div className="mock-stat"></div>
                            </div>
                            <div className="mock-table"></div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Features Section */}
            <section className="features-section">
                <div className="section-title slide-up">
                    <h2>Enterprise Capabilities</h2>
                    <p>Everything you need to manage your global workforce securely and efficiently.</p>
                </div>

                <div className="features-grid dashboard-grid slide-up">
                    <div className="feature-card glass-card">
                        <div className="feature-icon bg-teal">
                            <Users size={28} color="white" />
                        </div>
                        <h3>Employee Directory</h3>
                        <p>Maintain a centralized, secure database of all employees, roles, and administrative data.</p>
                    </div>

                    <div className="feature-card glass-card">
                        <div className="feature-icon bg-emerald">
                            <ShieldCheck size={28} color="white" />
                        </div>
                        <h3>Role-based Access</h3>
                        <p>Ensure data privacy with granular access controls for admins, managers, and employees.</p>
                    </div>

                    <div className="feature-card glass-card">
                        <div className="feature-icon bg-purple">
                            <BarChart3 size={28} color="white" />
                        </div>
                        <h3>Advanced Analytics</h3>
                        <p>Generate insights with interactive dashboards and real-time workforce analytics.</p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer glass-card">
                <p>© 2026 HR Sync Enterprise Platform. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Landing;
