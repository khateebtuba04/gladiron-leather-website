import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
    const { cartItems, getCartTotal, removeFromCart, updateQuantity } = useCart();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        pincode: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleProceed = () => {
        if (!formData.name || !formData.phone || !formData.address || !formData.pincode) {
            alert('Please fill in all shipping details first.');
            return;
        }

        // Navigate to payment page with formData
        navigate('/payment', { state: { formData } });
    };

    if (cartItems.length === 0) {
        return (
            <div className="container section-padding text-center empty-cart">
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added any premium leather sandals yet.</p>
                <Link to="/shop" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-block' }}>
                    Shop Collection
                </Link>
            </div>
        );
    }

    return (
        <div className="container section-padding">
            <h1 className="section-title text-center" style={{ marginBottom: '3rem' }}>Checkout</h1>
            <div className="checkout-grid">
                <div className="cart-items">
                    {cartItems.map((item, index) => (
                        <div key={`${item.id}-${item.selectedSize}-${item.selectedColor?.value}-${index}`} className="cart-item">
                            <div className="cart-image-wrapper">
                                <img src={item.image} alt={item.name} className="cart-item-image" />
                            </div>
                            <div className="cart-item-info">
                                <h3>{item.name}</h3>
                                <p className="item-variant">Size: {item.selectedSize} | Color: {item.selectedColor?.name}</p>
                                <p className="item-price">₹{item.price.toLocaleString()}</p>

                                <div className="item-controls">
                                    <div className="quantity-controls">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                                            className="qty-btn"
                                            disabled={item.quantity <= 1}
                                        >
                                            -
                                        </button>
                                        <span className="qty-value">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                                            className="qty-btn"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                                        className="remove-btn"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="order-summary-wrapper">
                    <div className="order-summary">
                        <h2>Order Summary</h2>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>₹{getCartTotal().toLocaleString()}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span className="text-free">Free</span>
                        </div>
                        <div className="summary-divider"></div>
                        <div className="summary-row total">
                            <span>Total</span>
                            <span>₹{getCartTotal().toLocaleString()}</span>
                        </div>

                        {/* Shipping Form */}
                        <div className="shipping-form">
                            <h3>Shipping Details</h3>
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleInputChange}
                                className="checkout-input"
                            />
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="checkout-input"
                            />
                            <textarea
                                name="address"
                                placeholder="Delivery Address"
                                value={formData.address}
                                onChange={handleInputChange}
                                className="checkout-input checkout-textarea"
                            />
                            <input
                                type="text"
                                name="pincode"
                                placeholder="Pincode"
                                value={formData.pincode}
                                onChange={handleInputChange}
                                className="checkout-input"
                            />
                        </div>

                        <button className="btn-primary checkout-btn" onClick={handleProceed}>
                            Proceed to Payment
                        </button>
                        <div className="secure-checkout">
                            <p>🔒 Secure Checkout</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
