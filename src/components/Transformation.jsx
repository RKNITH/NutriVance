import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

const transformationImages = [
    '/src/assets/doc-1.jpeg',
    '/src/assets/doc-2.jpeg',
    '/src/assets/doc-3.jpeg',
    '/src/assets/doc-4.jpeg',
    '/src/assets/doc-5.jpeg'
];

const Transformation = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Automatic sliding every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex(prev => (prev === transformationImages.length - 1 ? 0 : prev + 1));
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const nextSlide = () => {
        setCurrentIndex(prev => (prev === transformationImages.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentIndex(prev => (prev === 0 ? transformationImages.length - 1 : prev - 1));
    };

    return (
        <section className="py-24 bg-gradient-to-b from-slate-50 to-green-50" id="results">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-4xl font-extrabold text-green-800 mb-4 tracking-tight"
                    >
                        Real Results, Sustainable Change
                    </motion.h2>
                    <p className="text-green-700 max-w-2xl mx-auto italic text-lg md:text-xl">
                        "NutriVance believes in honest, safe, and transparent nutrition support that keeps individuals motivated."
                    </p>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Carousel */}
                    <div className="relative group">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="relative w-full rounded-2xl overflow-hidden shadow-2xl bg-white aspect-[4/3] md:aspect-[16/9]"
                        >
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={currentIndex}
                                    src={transformationImages[currentIndex]}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -50 }}
                                    transition={{ duration: 0.5 }}
                                    alt={`Transformation ${currentIndex + 1}`}
                                    className="w-full h-full object-cover"
                                />
                            </AnimatePresence>

                            {/* Overlay Labels */}
                            <div className="absolute bottom-4 left-4 right-4 flex justify-between pointer-events-none">
                                <span className="bg-orange-600/90 backdrop-blur-sm text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Before</span>
                                <span className="bg-green-600/90 backdrop-blur-sm text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">After</span>
                            </div>
                        </motion.div>

                        {/* Navigation Buttons */}
                        <button
                            onClick={prevSlide}
                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-lg text-green-700 hover:text-green-900 transition-colors z-10"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-lg text-green-700 hover:text-green-900 transition-colors z-10"
                        >
                            <ChevronRight size={24} />
                        </button>

                        {/* Pagination Dots */}
                        <div className="flex justify-center gap-2 mt-4">
                            {transformationImages.map((_, idx) => (
                                <div
                                    key={idx}
                                    className={`h-2 rounded-full transition-all ${idx === currentIndex ? 'w-6 bg-green-700' : 'w-2 bg-green-200'}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="space-y-6">
                        <h3 className="text-2xl md:text-3xl font-semibold text-green-900">The NutriVance Approach</h3>
                        <ul className="space-y-4">
                            {[
                                "Sustainable fat loss & weight management",
                                "Personalized meal plans (No crash diets)",
                                "PCOS, Thyroid & Diabetes management",
                                "Long-term habit building for life"
                            ].map((item, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.15 }}
                                    className="flex items-center gap-3 text-green-800 text-base md:text-lg"
                                >
                                    <CheckCircle2 className="text-green-500 w-6 h-6 flex-shrink-0" />
                                    <span>{item}</span>
                                </motion.li>
                            ))}
                        </ul>

                        <div className="pt-4">
                            <p className="text-green-700 text-sm mb-4 font-medium uppercase tracking-wide">Ready to start?</p>
                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                className="w-full md:w-auto bg-green-700 text-white px-10 py-4 rounded-xl font-bold shadow-xl hover:bg-green-800 transition-all duration-300"
                            >
                                Book Your Consultation
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Transformation;
