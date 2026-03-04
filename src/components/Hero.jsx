import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    const [offset, setOffset] = useState(0);

    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const x = (clientX / window.innerWidth - 0.5) * 2; // -1 to 1
        const y = (clientY / window.innerHeight - 0.5) * 2; // -1 to 1
        setMousePosition({ x, y });
    };

    const containerStyle = {
        transform: `perspective(1000px) rotateX(${mousePosition.y * -2}deg) rotateY(${mousePosition.x * 2}deg)`,
        transition: 'transform 0.1s ease-out'
    };

    const imageStyle = {
        transform: `translateX(${mousePosition.x * -20}px) translateY(${mousePosition.y * -20}px) scale(1.1)`,
        transition: 'transform 0.2s ease-out'
    };

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header className="hero" onMouseMove={handleMouseMove}>
            <div className="hero-visual">
                <div className="hero-image-container">
                    <img
                        src="https://cdn.store-assets.com/s/190466/i/5521186.jpeg"
                        alt="Artisan Cutting Leather"
                        className="hero-image"
                        style={imageStyle}
                    />
                    <div className="hero-overlay"></div>
                </div>
            </div>

            <div className="hero-content" style={containerStyle}>
                <div className="hero-text-wrapper">
                    <span className="hero-subtitle">Handcrafted Excellence</span>
                    <h1 className="hero-title">
                        <span className="d-block">Redefining</span>
                        <span className="italic-accent">Modern Luxury</span>
                    </h1>
                    <p className="hero-description">
                        Discover the art of fine leather. Meticulously crafted for those who appreciate the extraordinary.
                    </p>
                    <div className="hero-actions">
                        <button onClick={() => scrollToSection('collection')} className="btn btn-primary">Explore Collection</button>
                        <button onClick={() => scrollToSection('story')} className="btn btn-outline">Our Story</button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Hero;
