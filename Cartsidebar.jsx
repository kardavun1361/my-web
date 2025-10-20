import React from 'react';
import { useCart } from '../hooks/useCart';
import { CloseIcon } from './icons/CloseIcon';

const CartItemRow = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-start gap-4 py-4">
      <img src={item.imageUrl} alt={item.name} className="w-20 h-24 object-cover rounded-md" />
      <div className="flex-1">
        <h4 className="font-semibold text-white">{item.name}</h4>
        <p className="text-sm text-gray-400">{item.selectedSize} / {item.selectedColor}</p>
        <p className="text-lg font-bold text-brand-yellow mt-1">${item.price.toFixed(2)}</p>
        <div className="flex items-center mt-2">
          <button
            onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
            className="w-6 h-6 border border-gray-600 rounded-full text-gray-300"
          >
            -
          </button>
          <span className="w-10 text-center font-semibold">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
            className="w-6 h-6 border border-gray-600 rounded-full text-gray-300"
          >
            +
          </button>
        </div>
      </div>
      <button
        onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
        className="text-gray-500 hover:text-white transition-colors"
      >
        <CloseIcon className="w-5 h-5" />
      </button>
    </div>
  );
};

const CartSidebar = ({ isOpen, onClose }) => {
  const { cartItems, totalPrice } = useCart();
  const animationClass = isOpen ? 'animate-slide-in' : 'animate-slide-out';

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      ></div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-brand-dark z-50 shadow-2xl flex flex-col transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300 ease-in-out`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="font-display text-2xl text-white">Your Cart</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <CloseIcon />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
            <p className="text-gray-400">Your cart is feeling a bit empty.</p>
            <button
              onClick={onClose}
              className="mt-4 font-semibold text-brand-yellow hover:text-brand-pink transition-colors"
            >
              Let's fix that!
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 divide-y divide-gray-800">
            {cartItems.map((item) => (
              <CartItemRow
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                item={item}
              />
            ))}
          </div>
        )}

        {cartItems.length > 0 && (
          <div className="p-6 border-t border-gray-700 bg-gray-900">
            <div className="flex justify-between items-center font-semibold text-lg">
              <span className="text-gray-300">Subtotal</span>
              <span className="text-white">${totalPrice.toFixed(2)}</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Shipping & taxes calculated at checkout.</p>
            <button className="w-full mt-4 bg-brand-pink text-white py-3 rounded-full font-bold uppercase tracking-wider transform hover:scale-105 transition-transform duration-300">
              Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartSidebar;