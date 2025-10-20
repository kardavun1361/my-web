import React from 'react';

const ProductCard = ({ product, onSelect }) => {
  return (
    <div
      className="group cursor-pointer animate-fade-in"
      onClick={() => onSelect(product)}
    >
      <div className="aspect-[4/5] bg-gray-800 rounded-lg overflow-hidden relative border-2 border-transparent group-hover:border-brand-pink transition-all duration-300">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
          <div className="bg-brand-dark/80 backdrop-blur-sm text-white py-2 px-4 rounded-full text-sm font-bold inline-block">
            ${product.price.toFixed(2)}
          </div>
        </div>
      </div>
      <div className="mt-3 text-center">
        <h3 className="font-semibold text-base md:text-lg text-white group-hover:text-brand-yellow transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-gray-400">{product.category}</p>
      </div>
    </div>
  );
};

export default ProductCard;