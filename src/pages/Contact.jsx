import React from 'react';

const Contact = () => {
    return (
        <div className="container section-padding">
            <h1 className="text-center section-title">CONTACT US</h1>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                <p><strong>Location:</strong> Ambur, Tamil Nadu, India</p>
                <p><strong>Email:</strong> gladironleather@gmail.com</p>
                <p><strong>Phone:</strong> +91 7449008656</p>
            </div>
        </div>
    );
};

export default Contact;
