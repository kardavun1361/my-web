import React from 'react';

const Hero = () => {
  return (
    <div className="relative bg-black h-[60vh] md:h-[80vh] flex items-center justify-center text-center overflow-hidden">
      <img 
        src="https://picsum.photos/seed/hero-bg/1920/1080" 
        alt="Fashion model"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div className="relative z-10 p-8 animate-fade-in">
        <h1
          className="font-display text-5xl md:text-7xl lg:text-8xl text-white uppercase"
          style={{ textShadow: '0 0 15px rgba(255, 112, 166, 0.8)' }}
        >
          Unleash Your
        </h1>
        <h1
          className="font-display text-5xl md:text-7xl lg:text-8xl text-brand-yellow uppercase mt-2"
          style={{ textShadow: '0 0 15px rgba(255, 214, 112, 0.8)' }}
        >
          Inner Class
        </h1>
        <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto text-gray-200">
          Bold styles for the unapologetically authentic. Cop the latest drops inspired by Y2K, rave culture, and internet aesthetics.
        </p>
        <button className="mt-8 font-bold text-lg bg-brand-pink text-white py-3 px-10 rounded-full uppercase tracking-wider transform hover:scale-105 transition-transform duration-300 shadow-lg shadow-brand-pink/30">
          Shop The Vibe
        </button>
      </div>
    </div>
  );
};

export default Hero;