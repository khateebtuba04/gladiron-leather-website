import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const foundProduct = products.find(p => p.id === parseInt(id));
        setProduct(foundProduct);
        // Set default color to first color if available
        if (foundProduct?.colors && foundProduct.colors.length > 0) {
            setSelectedColor(foundProduct.colors[0]);
        }
    }, [id]);

    if (!product) {
        return <div className="container section-padding text-center">Loading product...</div>;
    }

    const sizes = product.sizes || [40, 41, 42, 43, 44, 45];
    const currentImages = selectedColor?.images || product.images || [product.image];

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % currentImages.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + currentImages.length) % currentImages.length);
    };

    const handleColorChange = (color) => {
        setSelectedColor(color);
        setCurrentImageIndex(0); // Reset to first image when color changes
    };

    const handleAddToCart = () => {
        if (!selectedSize) {
            alert('Please select a size');
            return;
        }
        if (product.colors && product.colors.length > 0 && !selectedColor) {
            alert('Please select a color');
            return;
        }

        addToCart(product, selectedSize, selectedColor);
        navigate('/checkout');
    };

    return (
        <div className="container section-padding product-detail-container">
            <div className="detail-image-section">
                <div className="detail-image-container">
                    <img
                        src={currentImages[currentImageIndex]}
                        alt={`${product.name} - ${selectedColor?.name || ''}`}
                        className="detail-image"
                    />
                    {currentImages.length > 1 && (
                        <>
                            <button className="image-nav-btn prev-btn" onClick={prevImage}>
                                <ChevronLeft size={24} />
                            </button>
                            <button className="image-nav-btn next-btn" onClick={nextImage}>
                                <ChevronRight size={24} />
                            </button>
                        </>
                    )}
                </div>
                {currentImages.length > 1 && (
                    <div className="image-indicators">
                        {currentImages.map((_, index) => (
                            <button
                                key={index}
                                className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
                                onClick={() => setCurrentImageIndex(index)}
                            />
                        ))}
                    </div>
                )}
            </div>

            <div className="detail-info">
                <span className="detail-category">{product.category}'s Collection</span>
                <h1 className="detail-title">{product.name}</h1>
                <p className="detail-price">₹{product.price.toLocaleString()}</p>

                <div className="detail-description">
                    <p>{product.description}</p>
                </div>

                {/* Color Selector */}
                {product.colors && product.colors.length > 0 && (
                    <div className="color-selector">
                        <p className="color-label">Select Color:</p>
                        <div className="color-options">
                            {product.colors.map((color) => (
                                <button
                                    key={color.value}
                                    className={`color-btn ${selectedColor?.value === color.value ? 'selected' : ''}`}
                                    onClick={() => handleColorChange(color)}
                                    title={color.name}
                                >
                                    {color.name}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <div className="size-selector">
                    <p className="size-label">Select Size (EU):</p>
                    <div className="size-options">
                        {sizes.map(size => (
                            <button
                                key={size}
                                className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                                onClick={() => setSelectedSize(size)}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="action-buttons">
                    <button className="add-to-cart-btn" onClick={handleAddToCart}>
                        ADD TO CART
                    </button>
                </div>

                <div className="detail-meta">
                    <p>Free shipping on all orders over ₹2000</p>
                    <p>Handcrafted in Ambur</p>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
