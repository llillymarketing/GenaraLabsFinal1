import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import Layout from './Layout.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderConfirmation from './pages/OrderConfirmation.jsx';
import Terms from './pages/Terms.jsx';
import Privacy from './pages/Privacy.jsx';
import Disclaimer from './pages/Disclaimer.jsx';
import ShippingPolicy from './pages/ShippingPolicy.jsx';
import RefundPolicy from './pages/RefundPolicy.jsx';

function AppLayout({ children, pageName }) {
  return <Layout currentPageName={pageName}>{children}</Layout>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout pageName="Home"><Home /></AppLayout>} />
        <Route path="/products" element={<AppLayout pageName="Products"><Products /></AppLayout>} />
        <Route path="/product-detail" element={<AppLayout pageName="ProductDetail"><ProductDetail /></AppLayout>} />
        <Route path="/about" element={<AppLayout pageName="About"><About /></AppLayout>} />
        <Route path="/contact" element={<AppLayout pageName="Contact"><Contact /></AppLayout>} />
        <Route path="/cart" element={<AppLayout pageName="Cart"><Cart /></AppLayout>} />
        <Route path="/checkout" element={<AppLayout pageName="Checkout"><Checkout /></AppLayout>} />
        <Route path="/order-confirmation" element={<AppLayout pageName="OrderConfirmation"><OrderConfirmation /></AppLayout>} />
        <Route path="/terms" element={<AppLayout pageName="Terms"><Terms /></AppLayout>} />
        <Route path="/privacy" element={<AppLayout pageName="Privacy"><Privacy /></AppLayout>} />
        <Route path="/disclaimer" element={<AppLayout pageName="Disclaimer"><Disclaimer /></AppLayout>} />
        <Route path="/shipping-policy" element={<AppLayout pageName="ShippingPolicy"><ShippingPolicy /></AppLayout>} />
        <Route path="/refund-policy" element={<AppLayout pageName="RefundPolicy"><RefundPolicy /></AppLayout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster richColors position="top-right" />
    </BrowserRouter>
  );
}