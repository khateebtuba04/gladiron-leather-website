import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import TrustSignals from '../components/TrustSignals';
import BrandStory from '../components/BrandStory';
import Newsletter from '../components/Newsletter';
import { products } from '../data/products';
import './Home.css';


const Home = () => {
    const featuredProducts = products.slice(0, 4);

    return (
        <div className="home">
            {/* Hero Section */}

            <Hero />

            {/* Trust Signals - Genuine Leather, etc. */}
            <TrustSignals />

            {/* Signature Collection */}
            {/* Signature Collection */}
            <section id="collection" className="collection-section container-fluid section-padding">
                <div className="container">
                    <div className="section-header">
                        <span className="section-subtitle">Premium Selection</span>
                        <h2 className="section-title">Signature Collection</h2>
                    </div>

                    <div className="product-grid">
                        {featuredProducts.map((product, index) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    <div className="view-all-btn-container">
                        <Link to="/shop" className="btn-view-all">View All Products &rarr;</Link>
                    </div>
                </div>
            </section>

            {/* Brand Story - The Art of Making */}
            <div id="story">
                <BrandStory />
            </div>

            {/* Newsletter */}
            <Newsletter />
        </div>
    );
};

export default Home;
