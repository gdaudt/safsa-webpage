import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import FeaturedProducts from "./components/FeaturedProducts";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import ProductDetail from "./pages/ProductDetail";
import OrderReview from "./pages/OrderReview";
import Checkout from "./pages/Checkout";

function HomePage({ onOpenCart }) {
  return (
    <div className="min-h-screen">
      <main>
        <Hero />
        <Categories />
        <FeaturedProducts onOpenCart={onOpenCart} />
        <About />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <Navbar onOpenCart={() => setCartOpen(true)} />
          <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
          <Routes>
            <Route path="/" element={<HomePage onOpenCart={() => setCartOpen(true)} />} />
            <Route
              path="/products/:id"
              element={<ProductDetail onOpenCart={() => setCartOpen(true)} />}
            />
            <Route path="/cart" element={<OrderReview />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
