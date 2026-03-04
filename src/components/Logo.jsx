import React from 'react';
import './Logo.css';

const Logo = () => {
    return (
        <div className="gladiron-logo">
            {/* Spartan Helmet - Background Removed & Adaptive Color */}
            <div className="logo-icon">
                <img
                    src="/spartan-logo-v2.png"
                    alt="Spartan Helmet"
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
            </div>

            <div className="logo-text-wrapper">
                <h1 className="logo-main">GLADIRON</h1>
                <div className="logo-sub-wrapper">
                    <span className="logo-line"></span>
                    <span className="logo-sub">LEATHER</span>
                    <span className="logo-line"></span>
                </div>
            </div>
        </div>
    );
};

export default Logo;
