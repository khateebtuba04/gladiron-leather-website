import React from 'react';
import './BrandStory.css';

const BrandStory = () => {
    return (
        <section className="brand-story">
            <div className="container story-grid">
                <div className="story-image-wrapper">
                    <img
                        src="/art-of-making.jpg"
                        alt="Artisan crafting leather"
                        className="story-image"
                    />
                </div>

                <div className="story-content">
                    <span className="story-label">The Art of Shoemaking</span>
                    <h2 className="story-title">Mastery in Every Stitch</h2>
                    <div className="story-divider"></div>

                    <p className="story-text">
                        Gladiron Leather was born in Ambur, India—a city renowned globally for its exceptional leather heritage.
                        For generations, our artisans have perfected the art of vegetable tanning and hand-stitching, creating sandals that are not just footwear, but a legacy of craftsmanship.
                    </p>
                    <p className="story-text">
                        We believe true luxury lies in the details. From the selection of full-grain hides to the final polish, every step is performed with patience and precision.
                    </p>

                    <div className="story-features">
                        <div className="feature">
                            <span className="feature-number">50+</span>
                            <span className="feature-name">Years Heritage</span>
                        </div>
                        <div className="feature">
                            <span className="feature-number">100%</span>
                            <span className="feature-name">Handcrafted</span>
                        </div>
                        <div className="feature">
                            <span className="feature-number">Top</span>
                            <span className="feature-name">Export Quality</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandStory;
