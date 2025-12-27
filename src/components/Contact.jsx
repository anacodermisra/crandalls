import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                    {/* Information */}
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 h-full">
                        <h2 className="font-display text-4xl font-bold text-brand-dark mb-8">Visit Us</h2>

                        <div className="space-y-6">
                            <div>
                                <h3 className="font-bold text-brand-red uppercase tracking-wider text-sm mb-2">Location</h3>
                                <p className="text-xl text-gray-800">10441 Route 47</p>
                                <p className="text-xl text-gray-800">Hebron, IL 60034</p>
                            </div>

                            <div>
                                <h3 className="font-bold text-brand-red uppercase tracking-wider text-sm mb-2">Call Us</h3>
                                <a href="tel:8156482609" className="text-2xl font-bold text-brand-dark hover:text-brand-red transition-colors">
                                    (815) 648-2609
                                </a>
                                <p className="text-sm text-gray-500 mt-1">Call for reservations or takeout!</p>
                            </div>

                            <div>
                                <h3 className="font-bold text-brand-red uppercase tracking-wider text-sm mb-2">Hours</h3>
                                <div className="space-y-2 text-gray-700">
                                    <div className="flex justify-between border-b border-gray-200 pb-2">
                                        <span>Thursday & Friday</span>
                                        <span className="font-bold">4:00pm - 8:00pm</span>
                                    </div>
                                    <div className="flex justify-between border-b border-gray-200 pb-2">
                                        <span>Saturday & Sunday</span>
                                        <span className="font-bold">12:00pm - 8:00pm</span>
                                    </div>
                                    <div className="flex justify-between text-gray-400">
                                        <span>Monday - Wednesday</span>
                                        <span>Closed</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="h-[500px] w-full bg-gray-200 rounded-2xl overflow-hidden shadow-lg">
                        <iframe
                            src="https://maps.google.com/maps?q=Crandall's%20Restaurant%20Hebron%20IL&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            title="Crandall's Restaurant Location"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
