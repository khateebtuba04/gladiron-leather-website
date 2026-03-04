import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Loader2 } from 'lucide-react';
import './Payment.css';

const Payment = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { cartItems, getCartTotal, clearCart } = useCart();
    const [paymentMethod, setPaymentMethod] = useState('upi');
    const [isVerifying, setIsVerifying] = useState(false);
    const [transactionId, setTransactionId] = useState('');

    // Redirect if no shipping data
    useEffect(() => {
        if (!state || !state.formData) {
            navigate('/checkout');
        }
    }, [state, navigate]);

    if (!state || !state.formData) return null;

    const { formData } = state;
    const cartTotal = getCartTotal();

    // UPI Details
    const upiId = 'thefishandcrabs@okaxis';
    const upiName = 'The Fish And Crabs';
    const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(upiName)}&am=${cartTotal}&cu=INR`;
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiLink)}`;

    const handlePaymentAction = () => {
        setIsVerifying(true);

        // Simulate Verification Delay (2 seconds)
        setTimeout(() => {
            completeOrder();
        }, 2000);
    };

    const completeOrder = () => {
        // Generate a random Order ID
        const orderId = `#GL-${Math.floor(1000 + Math.random() * 9000)}`;
        const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

        const orderItems = cartItems.map(item =>
            `▪ ${item.name} | Size: ${item.selectedSize} | Qty: ${item.quantity}\n   ₹${(item.price * item.quantity).toLocaleString()}\n   Image: ${window.location.origin}${item.image}`
        ).join('\n\n');

        const total = cartTotal.toLocaleString();
        const payStatus = paymentMethod === 'upi' ? `PAID (Ref: ${transactionId})` : 'Pending (COD)';

        // Clean Receipt Format
        const message = encodeURIComponent(
            `✅ *ORDER CONFIRMED*
----------------------------
🆔 *Order ID:* ${orderId}
📅 *Date:* ${date}
----------------------------
*ITEMS ORDERED:*
${orderItems}

*Total Amount: ₹${total}*
----------------------------
*PAYMENT STATUS:* ${payStatus}
${paymentMethod === 'upi' ? `🆔 *UPI Ref:* ${transactionId}` : ''}
----------------------------
*SHIPPING DETAILS:*
👤 ${formData.name}
📍 ${formData.address}
📮 ${formData.pincode}
📱 ${formData.phone}
----------------------------
Thank you for shopping with Gladiron!`
        );

        // Open WhatsApp
        window.open(`https://wa.me/917449008656?text=${message}`, '_blank');

        // Clear Cart and Redirect to Success Page
        clearCart();
        navigate('/order-success', { state: { orderId, paymentMethod } });
    };

    const isButtonDisabled = () => {
        if (isVerifying) return true;
        if (paymentMethod === 'upi') {
            return transactionId.length < 10; // Basic validation for UTR
        }
        return false;
    };

    return (
        <div className="container section-padding payment-page">
            <h1 className="section-title text-center">Payment</h1>

            <div className="payment-container">
                <div className="payment-summary">
                    <h2>Total to Pay</h2>
                    <p className="pay-amount">₹{cartTotal.toLocaleString()}</p>
                    <p className="shipping-info">Shipping to: <strong>{formData.name}</strong></p>
                </div>

                <div className="payment-methods">
                    <h3>Select Payment Method</h3>

                    <div className="method-selector">
                        <label className={`method-card ${paymentMethod === 'upi' ? 'active' : ''}`}>
                            <input
                                type="radio"
                                name="payment"
                                value="upi"
                                checked={paymentMethod === 'upi'}
                                onChange={() => setPaymentMethod('upi')}
                            />
                            <div className="method-info">
                                <span className="method-title">UPI / QR Scan</span>
                                <span className="method-desc">Pay via GPay, PhonePe, Paytm</span>
                            </div>
                        </label>

                        <label className={`method-card ${paymentMethod === 'cod' ? 'active' : ''}`}>
                            <input
                                type="radio"
                                name="payment"
                                value="cod"
                                checked={paymentMethod === 'cod'}
                                onChange={() => setPaymentMethod('cod')}
                            />
                            <div className="method-info">
                                <span className="method-title">Cash on Delivery</span>
                                <span className="method-desc">Pay when you receive the order</span>
                            </div>
                        </label>
                    </div>

                    {paymentMethod === 'upi' && (
                        <div className="qr-section">
                            <div className="qr-wrapper">
                                <img src={qrCodeUrl} alt="Scan to Pay" />
                            </div>
                            <p className="scan-instruction">Scan with any UPI App</p>
                            <p className="upi-id-display">UPI ID: {upiId}</p>

                            <div className="utr-input-group">
                                <label>Enter UPI Transaction ID / UTR</label>
                                <input
                                    type="text"
                                    placeholder="e.g. 408234567890"
                                    className="utr-input"
                                    value={transactionId}
                                    onChange={(e) => setTransactionId(e.target.value.replace(/\D/g, '').slice(0, 12))}
                                />
                                <p className="utr-helper">Check your payment app history for the 12-digit UTR number.</p>
                            </div>
                        </div>
                    )}
                </div>

                <button
                    className="btn-primary confirm-btn"
                    onClick={handlePaymentAction}
                    disabled={isButtonDisabled()}
                >
                    {paymentMethod === 'upi' ? 'Verify & Place Order' : 'Confirm Order'}
                </button>
            </div>

            {/* Verification Overlay */}
            {isVerifying && (
                <div className="verification-overlay">
                    <div className="verification-content">
                        <Loader2 className="verify-spinner" size={48} />
                        <h2>Verifying Payment...</h2>
                        <p>Validating Transaction ID: {transactionId}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Payment;
