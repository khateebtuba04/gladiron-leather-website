import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Logo from './Logo';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { cartItems } = useCart();

    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    // Check if we are on home page to stick with transparent bg initially
    const isHome = location.pathname === '/';

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [scrolled]);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${!isHome ? 'dark-nav' : ''}`}>
            <div className="container navbar-container">
                <Link to="/" style={{ textDecoration: 'none' }}>
                    <Logo />
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/shop" className="nav-link">Shop</Link>
                    <Link to="/about" className="nav-link">About</Link>
                    <Link to="/contact" className="nav-link">Contact</Link>
                </div>

                <div className="nav-icons">
                    <Link to="/checkout" className="nav-icon-btn cart-btn-wrapper">
                        <ShoppingBag size={20} />
                        {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
                    </Link>
                    <button className="mobile-menu-btn" onClick={toggleMenu}>
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
                <Link to="/" className="mobile-nav-link" onClick={toggleMenu}>Home</Link>
                <Link to="/shop" className="mobile-nav-link" onClick={toggleMenu}>Shop</Link>
                <Link to="/about" className="mobile-nav-link" onClick={toggleMenu}>About</Link>
                <Link to="/contact" className="mobile-nav-link" onClick={toggleMenu}>Contact</Link>
            </div>
        </nav >
    );
};

export default Navbar;
