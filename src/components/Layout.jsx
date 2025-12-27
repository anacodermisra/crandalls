import React, { useState, useEffect } from 'react';
import logo from '../assets/logo.png';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white shadow-md border-b-2 border-brand-red ${scrolled ? 'py-2' : 'py-4'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <a href="#" className="block">
                    {/* Logo Section */}
                    <img
                        src={logo}
                        alt="Crandall's Chicken - Best Chicken in River Falls"
                        className={`transition-all duration-300 ${scrolled ? 'h-12' : 'h-16 md:h-20'}`}
                    />
                </a>
                <div className="flex gap-8 font-sans font-medium text-sm md:text-base items-center text-brand-dark">
                    <a href="#hero" className="hover:text-brand-red transition-colors">Home</a>
                    <a href="#menu" className="hover:text-brand-red transition-colors">Menu</a>
                    <a href="#about" className="hover:text-brand-red transition-colors">History</a>
                    <a href="#contact" className="hover:text-brand-red transition-colors">Contact</a>
                </div>
            </div>
        </nav>
    );
};

const Footer = () => {
    return (
        <footer className="bg-brand-dark text-white py-12 font-sans">
            <div className="container mx-auto px-6 text-center">
                <h3 className="font-display text-2xl font-bold text-brand-yellow mb-4">CRANDALL'S CHICKEN</h3>
                <p className="mb-2">1044 South Main River Falls, WI 54022</p>
                <p className="mb-6 hover:text-brand-red transition-colors">
                    <a href="tel:715-425-0600">715-425-0600</a>
                </p>
                <div className="mb-6 text-sm text-gray-400">
                    <p>Thursday & Friday 4:00pm - 8:00pm</p>
                    <p>Saturday & Sunday 12:00pm - 8:00pm</p>
                </div>
                <div className="text-xs text-gray-500">
                    &copy; {new Date().getFullYear()} Crandall's Chicken. Recreated for demo.
                </div>
            </div>
        </footer>
    );
};

const Layout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
