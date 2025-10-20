
import React, { useState } from 'react';
import type { Product } from '../types';
import { useCart } from '../hooks/useCart';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [showSuccess, setShowSuccess] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };
  
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <button onClick={onClose} className="mb-8 font-semibold text-brand-yellow hover:text-brand-pink transition-colors">
        &larr; Back to All Products
      </button>
      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        <div className="aspect-[4/5] bg-gray-800 rounded-lg overflow-hidden border-2 border-gray-700">
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div>
          <h1 className="font-display text-4xl md:text-5xl text-white">{product.name}</h1>
          <p className="text-3xl font-bold text-brand-pink mt-2">${product.price.toFixed(2)}</p>
          <p className="text-gray-300 mt-6">{product.description}</p>
          
          <div className="mt-8">
            <h3 className="text-sm font-bold uppercase text-gray-400 tracking-wider">Color</h3>
            <div className="flex items-center gap-3 mt-2">
              {product.colors.map(color => (
                <button 
                  key={color} 
                  onClick={() => setSelectedColor(color)}
                  className={`py-2 px-4 rounded-full text-sm font-semibold border-2 transition-all ${selectedColor === color ? 'bg-brand-yellow text-brand-dark border-brand-yellow' : 'border-gray-600 text-gray-200 hover:border-brand-yellow'}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
          
          <div className="mt-8">
            <h3 className="text-sm font-bold uppercase text-gray-400 tracking-wider">Size</h3>
            <div className="flex items-center gap-3 mt-2">
              {product.sizes.map(size => (
                <button 
                  key={size} 
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 rounded-full text-sm font-semibold border-2 flex items-center justify-center transition-all ${selectedSize === size ? 'bg-brand-yellow text-brand-dark border-brand-yellow' : 'border-gray-600 text-gray-200 hover:border-brand-yellow'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <button 
              onClick={handleAddToCart}
              className="w-full bg-brand-pink text-white py-4 rounded-full font-bold uppercase tracking-wider transform hover:scale-105 transition-transform duration-300 shadow-lg shadow-brand-pink/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
            {showSuccess && (
                 <p className="text-center mt-4 text-brand-green font-semibold animate-fade-in">Added to cart!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
