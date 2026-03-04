import React, { useState } from 'react';
import './TrackOrder.css';

const TrackOrder = () => {
    const [awb, setAwb] = useState('');

    const handleTrack = (e) => {
        e.preventDefault();
        if (!awb.trim()) {
            alert('Please enter a tracking number.');
            return;
        }
        // Open 17TRACK with the AWB number
        window.open(`https://t.17track.net/en#nums=${awb}`, '_blank');
    };

    return (
        <div className="container section-padding track-order-page">
            <div className="track-container">
                <h1 className="section-title text-center">Track Your Order</h1>
                <p className="track-desc text-center">
                    Enter your Tracking Number (AWB) sent to your WhatsApp/SMS to check the current status of your shipment.
                </p>

                <form onSubmit={handleTrack} className="track-form">
                    <input
                        type="text"
                        placeholder="Enter Tracking ID (e.g., 123456789)"
                        value={awb}
                        onChange={(e) => setAwb(e.target.value)}
                        className="track-input"
                    />
                    <button type="submit" className="btn-primary track-btn">
                        Track Status
                    </button>
                </form>

                <div className="courier-info text-center">
                    <p>We use premium courier partners:</p>
                    <div className="courier-logos">
                        <span>Delhivery</span>
                        <span>BlueDart</span>
                        <span>DTDC</span>
                        <span>Xpressbees</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrackOrder;
