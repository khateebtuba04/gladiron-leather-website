import React from 'react';

const PageLayout = ({ title, children }) => (
    <div className="container section-padding">
        <h1 className="section-title text-center" style={{ marginTop: '2rem' }}>{title}</h1>
        <div style={{ maxWidth: '800px', margin: '0 auto', lineHeight: '1.8', color: 'var(--color-text-light)' }}>
            {children}
        </div>
    </div>
);

export const Shipping = () => (
    <PageLayout title="Shipping Policy">
        <p>At Gladiron Leather, we take pride in delivering your handcrafted sandals with care. All orders are processed within 2-3 business days.</p>
        <h3>Domestic Shipping</h3>
        <p>We verify and ship all orders from our Ambur warehouse. Standard shipping typically takes 5-7 business days across India.</p>
        <h3>International Shipping</h3>
        <p>We are currently working on enabling international shipping. Stay tuned!</p>
    </PageLayout>
);

export const Returns = () => (
    <PageLayout title="Exchange Policy">
        <p>At Gladiron Leather, we ensure every pair is crafted to perfection. Please note that <strong>we do not accept returns</strong> once a product is sold.</p>
        <h3>Damaged or Defective Items</h3>
        <p>We only offer exchanges in the unlikely event that you receive a damaged product. If you receive a defective item, we will gladly exchange it for a fresh pair.</p>
        <h3>Conditions</h3>
        <ul>
            <li>The issue must be reported within 24 hours of delivery.</li>
            <li>Items must be unworn and in original packaging.</li>
            <li>Proof of damage (photos/video) is required.</li>
        </ul>
        <p>To request an exchange, please contact us on WhatsApp at +91 74490 08656.</p>
    </PageLayout>
);

export const FAQ = () => (
    <PageLayout title="Frequently Asked Questions">
        <h3>Is it 100% genuine leather?</h3>
        <p>Absolutely. We use only premium full-grain vegetable-tanned leather sourced from the finest tanneries in Ambur. No synthetics, just pure, authentic leather that ages beautifully.</p>

        <h3>How do I care for my leather sandals?</h3>
        <p>Keep them dry and clean with a soft cloth. Use a good quality leather conditioner occasionally to maintain flexibility and shine.</p>

        <h3>Do you offer Cash on Delivery (COD)?</h3>
        <p>Yes, we offer Cash on Delivery for most pincodes across India. You can pay comfortably when your order arrives.</p>

        <h3>How can I track my order?</h3>
        <p>Once your order is shipped, you will receive a tracking link via SMS and WhatsApp. You can use that link to see real-time updates.</p>

        <h3>Where are your products made?</h3>
        <p>All our products are 100% handcrafted in Ambur, India, known globally as the Leather City, by master artisans with generations of experience.</p>

        <h3>What if I order the wrong size?</h3>
        <p>No worries! We offer a hassle-free exchange policy. Just contact us within 24 hours of delivery, and we'll help you get the perfect fit.</p>
    </PageLayout>
);

export const SizeGuide = () => (
    <PageLayout title="Size Guide">
        <p className="text-center">Find your perfect fit.</p>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '2rem', textAlign: 'center', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <thead>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', backgroundColor: 'rgba(255, 255, 255, 0.05)' }}>
                    <th style={{ padding: '1rem', color: 'var(--color-secondary)' }}>EU Size</th>
                    <th style={{ padding: '1rem', color: 'var(--color-secondary)' }}>UK Size</th>
                    <th style={{ padding: '1rem', color: 'var(--color-secondary)' }}>US Size</th>
                    <th style={{ padding: '1rem', color: 'var(--color-secondary)' }}>Foot Length (cm)</th>
                </tr>
            </thead>
            <tbody>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}><td style={{ padding: '1rem' }}>40</td><td>6</td><td>7</td><td>25.4</td></tr>
                <tr style={{ background: 'rgba(255, 255, 255, 0.02)', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}><td style={{ padding: '1rem' }}>41</td><td>7</td><td>8</td><td>26.0</td></tr>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}><td style={{ padding: '1rem' }}>42</td><td>8</td><td>9</td><td>26.7</td></tr>
                <tr style={{ background: 'rgba(255, 255, 255, 0.02)', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}><td style={{ padding: '1rem' }}>43</td><td>9</td><td>10</td><td>27.3</td></tr>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}><td style={{ padding: '1rem' }}>44</td><td>10</td><td>11</td><td>27.9</td></tr>
                <tr style={{ background: 'rgba(255, 255, 255, 0.02)' }}><td style={{ padding: '1rem' }}>45</td><td>11</td><td>12</td><td>28.6</td></tr>
            </tbody>
        </table>
    </PageLayout>
);
