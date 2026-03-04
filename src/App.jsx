import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import { Shipping, Returns, FAQ, SizeGuide } from './pages/LegalPages';
import './App.css';

import Cursor from './components/Cursor';
import ScrollToTop from './components/ScrollToTop';

import { CartProvider } from './context/CartContext';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import TrackOrder from './pages/TrackOrder';
import OrderSuccess from './pages/OrderSuccess';

function App() {
  return (
    <Router>
      <CartProvider>
        <ScrollToTop />
        <Cursor />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/track-order" element={<TrackOrder />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/shipping" element={<Shipping />} />
            <Route path="/returns" element={<Returns />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/size-guide" element={<SizeGuide />} />
          </Routes>
        </Layout>
      </CartProvider>
    </Router>
  );
}

export default App;
