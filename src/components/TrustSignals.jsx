import React, { useState } from 'react';
import { ShieldCheck, UserCheck, Star } from 'lucide-react'; // Changed icons for "Pillars"
import './TrustSignals.css';

const TrustSignals = () => {
    const [activeIndex, setActiveIndex] = useState(1); // Default to middle card

    const pillars = [
        {
            id: 0,
            icon: <ShieldCheck size={48} />,
            title: "Genuine Leather",
            subtitle: "Vegetable Tanned",
            desc: "Sourced from the finest tanneries, our full-grain leather ages gracefully, developing a unique patina that tells your story over time. No synthetics, just pure, authentic quality."
        },
        {
            id: 1,
            icon: <UserCheck size={48} />,
            title: "Master Craftsmanship",
            subtitle: "Artisan Made",
            desc: "Every stitch is placed by hand. Our master artisans in Ambur combine generations of tradition with modern precision to create footwear that is not just worn, but experienced."
        },
        {
            id: 2,
            icon: <Star size={48} />,
            title: "Lasting Comfort",
            subtitle: "Engineered Fit",
            desc: "Luxury shouldn't be painful. Our ergonomic footbeds and improved arch support ensure that you walk in cloud-like comfort, from the boardroom to the boardwalk."
        }
    ];

    return (
        <section className="pillars-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">Why Choose Gladiron</span>
                    <h2 className="section-title">The Pillars of Quality</h2>
                </div>

                <div className="pillars-container">
                    {pillars.map((pillar, index) => (
                        <div
                            key={pillar.id}
                            className={`pillar-card ${activeIndex === index ? 'active' : ''}`}
                            onMouseEnter={() => setActiveIndex(index)}
                        >
                            <div className="pillar-content">
                                <div className="pillar-icon-wrapper">
                                    {pillar.icon}
                                </div>
                                <h3 className="pillar-title">
                                    {pillar.title}
                                    <span className="pillar-subtitle">{pillar.subtitle}</span>
                                </h3>
                                <div className="pillar-desc-wrapper">
                                    <p className="pillar-desc">{pillar.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustSignals;
