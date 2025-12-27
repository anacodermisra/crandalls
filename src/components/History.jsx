import React from 'react';

const History = () => {
    return (
        <section id="about" className="py-20 bg-brand-dark text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pattern-dots"></div> {/* Abstract pattern placeholder */}
            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-yellow mb-8">Our Story</h2>
                    <div className="prose prose-lg prose-invert mx-auto text-gray-300">
                        <p className="mb-6">
                            For over 50 years, Crandall's Chicken has been a staple of River Falls, serving up the finest home-style chicken dinners with a commitment to quality and tradition.
                        </p>
                        <p className="mb-6">
                            Established in 1970, we believe in doing things the right way. From our secret breading recipe to our freshly baked rolls, every meal is prepared with care and served with a smile.
                        </p>
                        <p>
                            Whether you're joining us for a family dinner or picking up a bucket to go, we're proud to be part of your table.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default History;
