import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import ProductDetail from './components/ProductDetail';
import CartSidebar from './components/CartSidebar';
import { products } from './data/products';
import { CartProvider } from './context/CartContext';

const App = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  const handleCloseDetail = () => {
    setSelectedProduct(null);
  };

  const handleToggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  return (
    <CartProvider>
      <div className="bg-brand-dark text-white font-sans min-h-screen antialiased overflow-x-hidden">
        <Header onCartClick={handleToggleCart} />
        <main className="pt-20">
          {selectedProduct ? (
            <ProductDetail product={selectedProduct} onClose={handleCloseDetail} />
          ) : (
            <>
              <Hero />
              <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h2 className="font-display text-4xl md:text-5xl text-center mb-8 text-brand-yellow">Featured Drops</h2>
                <ProductGrid products={products} onProductSelect={handleProductSelect} />
              </div>
            </>
          )}
        </main>
        <CartSidebar isOpen={isCartOpen} onClose={handleToggleCart} />
        <Footer />
      </div>
    </CartProvider>
  );
};

export default App;