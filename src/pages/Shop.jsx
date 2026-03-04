import React from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Shop.css';

const Shop = () => {
    return (
        <div className="container section-padding">
            <h1 className="text-center section-title shop-title">SHOP ALL</h1>
            <div className="shop-grid">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default Shop;
