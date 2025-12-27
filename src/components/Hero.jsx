import React from 'react';
import heroImg from '../assets/chicken-hero.jpg';

const Hero = () => {
    return (
        <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroImg}
                    alt="Famous Crandall's Chicken Platter - Best in River Falls"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
                <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-brand-yellow drop-shadow-md">
                    Home Style Cooking
                </h1>
                <p className="font-sans text-xl md:text-2xl mb-10 text-gray-100 max-w-2xl mx-auto drop-shadow-sm">
                    Serving the best chicken in River Falls since 1970. Experience tradition in every bite.
                </p>
                <a
                    href="#menu"
                    className="inline-block bg-brand-red hover:bg-red-700 text-white font-bold py-4 px-10 rounded-full transition-all transform hover:scale-105 shadow-lg border-2 border-transparent hover:border-brand-yellow"
                >
                    View Menu
                </a>
            </div>
        </section>
    );
};

export default Hero;
