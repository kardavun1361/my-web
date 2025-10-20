import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <h3 className="font-display text-2xl text-white">CLASSY VIBES</h3>
            <p className="mt-2 text-gray-400 max-w-sm">
              Dressing the internet's main characters. Stay weird, stay wired.
            </p>
            <div className="mt-6">
              <label htmlFor="email-newsletter" className="sr-only">
                Email for newsletter
              </label>
              <div className="flex rounded-full border border-gray-700 p-1 focus-within:border-brand-pink">
                <input
                  type="email"
                  id="email-newsletter"
                  placeholder="Enter your email for drops"
                  className="bg-transparent w-full py-2 px-4 text-white placeholder-gray-500 outline-none"
                />
                <button className="bg-brand-yellow text-brand-dark font-bold rounded-full px-5 py-2 text-sm whitespace-nowrap hover:opacity-90 transition-opacity">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-gray-300">Shop</h4>
            <ul className="mt-4 space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">New Drops</a></li>
              <li><a href="#" className="hover:text-white">T-Shirts</a></li>
              <li><a href="#" className="hover:text-white">Hoodies</a></li>
              <li><a href="#" className="hover:text-white">Accessories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-gray-300">Info</h4>
            <ul className="mt-4 space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
              <li><a href="#" className="hover:text-white">Shipping</a></li>
              <li><a href="#" className="hover:text-white">Returns</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-gray-300">Follow</h4>
            <ul className="mt-4 space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Instagram</a></li>
              <li><a href="#" className="hover:text-white">TikTok</a></li>
              <li><a href="#" className="hover:text-white">Twitter</a></li>
              <li><a href="#" className="hover:text-white">Pinterest</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Classy Vibes Inc. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;