import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Instagram, MessageCircle, MessageSquareText } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const scrollToSection = (id) => {
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            const element = document.getElementById(id);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-section brand-section">
                    <h3>GLADIRON LEATHER</h3>
                    <p className="footer-desc">Premium handcrafted leather sandals from Ambur, India. Experience luxury and comfort in every step.</p>
                    <div className="social-icons">
                        <a href="https://instagram.com/gladiron_leather" target="_blank" rel="noopener noreferrer" className="social-icon" title="Instagram">
                            <Instagram size={20} />
                        </a>
                        <a href="https://wa.me/917449008656" target="_blank" rel="noopener noreferrer" className="social-icon" title="WhatsApp">
                            <MessageCircle size={20} />
                        </a>
                        <a href="sms:+917449008656" className="social-icon" title="Message">
                            <MessageSquareText size={20} />
                        </a>
                    </div>
                </div>

                <div className="footer-links-wrapper">
                    <div className="footer-section">
                        <h4>Explore</h4>
                        <ul className="footer-links">
                            <li><button onClick={() => scrollToSection('story')} className="footer-link-btn">Our Story</button></li>
                            <li><Link to="/about">About Us</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Home</h4>
                        <ul className="footer-links">
                            <li><Link to="/" onClick={() => window.scrollTo(0, 0)}>Home</Link></li>
                            <li><Link to="/shop">Shop Collection</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Support</h4>
                        <ul className="footer-links">
                            <li><Link to="/shipping">Shipping Policy</Link></li>
                            <li><Link to="/returns">Returns & Exchange</Link></li>
                            <li><Link to="/track-order">Track Your Order</Link></li>
                            <li><Link to="/size-guide">Size Guide</Link></li>
                            <li><Link to="/faq">FAQ</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Contact</h4>
                        <ul className="footer-contacts">
                            <li>Ambur, Tamil Nadu, India</li>
                            <li><a href="mailto:gladironleather@gmail.com">gladironleather@gmail.com</a></li>
                            <li><a href="tel:+917449008656">+91 74490 08656</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <p>&copy; {new Date().getFullYear()} Gladiron Leather. All rights reserved.</p>
                        <div className="footer-legal">
                            <Link to="#">Privacy Policy</Link>
                            <Link to="#">Terms of Service</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
