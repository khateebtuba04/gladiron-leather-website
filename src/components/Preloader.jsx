import React, { useEffect, useState } from 'react';
import './Preloader.css';
import Logo from './Logo';

const Preloader = ({ onComplete }) => {
    const [visible, setVisible] = useState(true);
    const [animateLogo, setAnimateLogo] = useState(false);

    useEffect(() => {
        // Start animation sequence
        setTimeout(() => setAnimateLogo(true), 100);

        // Finish after 2.5s
        const timer = setTimeout(() => {
            setVisible(false);
            if (onComplete) onComplete();
        }, 2200);

        return () => clearTimeout(timer);
    }, [onComplete]);

    if (!visible) return null;

    return (
        <div className={`preloader ${!visible ? 'fade-out' : ''}`}>
            <div className={`preloader-logo ${animateLogo ? 'active' : ''}`}>
                <Logo />
            </div>
            <div className="preloader-text">
                <span>M</span>
                <span>A</span>
                <span>S</span>
                <span>T</span>
                <span>E</span>
                <span>R</span>
                <span>Y</span>
            </div>
        </div>
    );
};

export default Preloader;
