import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const cardRef = useRef(null);
    const [transformStyle, setTransformStyle] = useState('');

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;

        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / 20) * -1; // Invert for natural tilt
        const rotateY = (x - centerX) / 20;

        setTransformStyle(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
    };

    const handleMouseLeave = () => {
        setTransformStyle('perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)');
    };

    return (
        <div
            className="product-card-wrapper"
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transform: transformStyle, transition: 'transform 0.1s ease-out' }}
        >
            <Link to={`/product/${product.id}`} className="product-card group">
                <div className="product-image-container">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="product-image"
                    />
                    <div className="product-overlay">
                        <button className="view-btn">Quick View</button>
                    </div>
                </div>
                <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-price">₹{product.price}</p>
                </div>
            </Link>
        </div>
    );
};

export default ProductCard;
