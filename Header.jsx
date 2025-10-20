import React from 'react';
import { ShoppingCartIcon } from './icons/ShoppingCartIcon';
import { UserIcon } from './icons/UserIcon';
import { SearchIcon } from './icons/SearchIcon';
import { useCart } from '../hooks/useCart';

const Header = ({ onCartClick }) => {
  const { cartCount } = useCart();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/80 backdrop-blur-sm border-b border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="text-3xl font-display text-white tracking-wider">
            <a href="/">CLASSY VIBES</a>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-semibold uppercase tracking-wider hover:text-brand-pink transition-colors">New Drops</a>
            <a href="#" className="text-sm font-semibold uppercase tracking-wider hover:text-brand-pink transition-colors">Clothing</a>
            <a href="#" className="text-sm font-semibold uppercase tracking-wider hover:text-brand-pink transition-colors">Accessories</a>
            <a href="#" className="text-sm font-semibold uppercase tracking-wider text-brand-yellow hover:text-brand-pink transition-colors">Sale</a>
          </nav>

          <div className="flex items-center space-x-5">
            <button className="text-white hover:text-brand-yellow transition-colors">
              <SearchIcon />
            </button>
            <button className="text-white hover:text-brand-yellow transition-colors">
              <UserIcon />
            </button>
            <button onClick={onCartClick} className="relative text-white hover:text-brand-yellow transition-colors">
              <ShoppingCartIcon />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-brand-pink text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;