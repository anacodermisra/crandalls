import React, { useState, useEffect } from 'react';

const AnnouncementPopup = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Show popup after a short delay on every refresh
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const closePopup = () => {
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative transform scale-100 transition-transform duration-300 border-t-8 border-brand-red">
                <button
                    onClick={closePopup}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label="Close announcement"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="text-center">
                    <div className="bg-brand-yellow/20 text-brand-red w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                        </svg>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-gray-900 mb-4">Holiday Updates!</h3>

                    <div className="space-y-4 text-gray-600 mb-8">
                        <p className="font-medium text-brand-red">
                            🎄 Ugly Christmas Sweater Weekend
                            <br />
                            <span className="text-sm text-gray-500 font-normal">December 19th - 21st</span>
                        </p>

                        <p>
                            We will be <span className="font-bold">CLOSED</span> December 22nd - 25th.
                            <br />
                            Reopening <span className="font-bold">Friday, December 26th</span>.
                        </p>
                    </div>

                    <button
                        onClick={closePopup}
                        className="w-full bg-brand-red text-white font-bold py-3 px-6 rounded-xl hover:bg-red-700 transition-colors shadow-lg"
                    >
                        Got it, Thanks!
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AnnouncementPopup;
