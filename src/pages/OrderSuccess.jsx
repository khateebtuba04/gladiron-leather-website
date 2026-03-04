import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import './OrderSuccess.css';

const OrderSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { orderId, paymentMethod } = location.state || {}; // Destructure paymentMethod

    useEffect(() => {
        if (!location.state) {
            navigate('/');
        }
    }, [location, navigate]);

    if (!location.state) return null;

    return (
        <div className="container section-padding success-page">
            <div className="success-card">
                <div className="success-icon">
                    <CheckCircle size={80} color="#4bb543" />
                </div>
                <h1>Order Placed Successfully</h1>
                <p className="success-desc">
                    Your order has been verified and forwarded to our team.
                </p>

                <div className="order-details-grid">
                    <div className="order-id-box">
                        <span>Order ID</span>
                        <strong>{orderId}</strong>
                    </div>
                    <div className="payment-status-box">
                        <span>Payment Status</span>
                        <strong>{paymentMethod === 'upi' ? 'Paid (Verified)' : 'Pending (COD)'}</strong>
                    </div>
                </div>

                <div className="success-actions">
                    <Link to="/shop" className="btn-primary" style={{ width: '100%' }}>
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;
