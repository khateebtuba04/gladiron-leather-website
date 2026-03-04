import React, { useState } from 'react';
import './Newsletter.css';

const Newsletter = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Thank you for subscribing with ${email}!`);
        setEmail('');
    };

    return (
        <section className="newsletter">
            <div className="container">
                <h2 className="newsletter-title">Join the Inner Circle</h2>
                <p className="newsletter-desc">Subscribe to receive exclusive offers, early access to new collections, and stories from our artisans.</p>
                <form onSubmit={handleSubmit} className="newsletter-form">
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="newsletter-input"
                    />
                    <button type="submit" className="btn-primary newsletter-btn">SUBSCRIBE</button>
                </form>
            </div>
        </section>
    );
};

export default Newsletter;
