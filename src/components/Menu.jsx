import React from 'react';
import { menuCategories } from '../data/menu';

const Menu = () => {
    return (
        <section id="menu" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-dark mb-4">Our Menu</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">Freshly prepared, home-style cooking that brings the family together.</p>
                </div>

                <div className="space-y-16">
                    {menuCategories.map((category) => (
                        <div key={category.id} className="bg-white rounded-2xl shadow-sm p-8 md:p-12 border border-gray-100">
                            <h3 className="font-display text-3xl font-bold text-brand-red mb-2">{category.title}</h3>
                            {category.description && (
                                <p className="text-gray-500 italic mb-8 border-b pb-4 inline-block">{category.description}</p>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                                {category.items.map((item, index) => (
                                    <div key={index} className="flex justify-between items-start group">
                                        <div>
                                            <h4 className="font-bold text-lg text-gray-800 group-hover:text-brand-red transition-colors">{item.name}</h4>
                                            {item.description && (
                                                <p className="text-sm text-gray-500">{item.description}</p>
                                            )}
                                        </div>
                                        <div className="font-bold text-brand-dark bg-gray-50 px-3 py-1 rounded-full text-sm">
                                            ${item.price}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Menu;
