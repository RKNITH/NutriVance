import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

// IMPORT YOUR IMAGES - This ensures Vite bundles them for Vercel
import img1 from '../assets/doc-1.jpeg';
import img2 from '../assets/doc-2.jpeg';
import img3 from '../assets/doc-3.jpeg';
import img4 from '../assets/doc-4.jpeg';
import img5 from '../assets/doc-5.jpeg';

// Array using the imported variables
const transformationImages = [img1, img2, img3, img4, img5];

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
        /* Background updated to a soft amber/gold tint to match logo wings */
        <section className="py-24 bg-gradient-to-b from-slate-50 to-amber-50/30" id="results">
            <div className="max-w-7xl mx-auto px-4">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight"
                    >
                        Real Results, <span className="text-red-700">Sustainable Change</span>
                    </motion.h2>
                    <p className="text-gray-600 max-w-2xl mx-auto italic text-lg md:text-xl leading-relaxed">
                        "NutriVance believes in honest, safe, and transparent nutrition support that keeps individuals motivated."
                    </p>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* Left: Image Carousel */}
                    <div className="relative group">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            /* Added red/gold border accent */
                            className="relative w-full rounded-3xl overflow-hidden shadow-2xl bg-white border-4 border-white aspect-[4/5] md:aspect-square lg:aspect-[4/3]"
                        >
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={currentIndex}
                                    src={transformationImages[currentIndex]}
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -30 }}
                                    transition={{ duration: 0.5, ease: "easeInOut" }}
                                    alt={`Transformation ${currentIndex + 1}`}
                                    className="w-full h-full object-cover"
                                />
                            </AnimatePresence>

                            {/* Floating Labels - Matches the Orange-Red and Gold theme */}
                            <div className="absolute bottom-6 left-6 right-6 flex justify-between pointer-events-none">
                                <span className="bg-red-700/90 backdrop-blur-md text-white px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                                    Before
                                </span>
                                <span className="bg-amber-500/90 backdrop-blur-md text-white px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                                    After
                                </span>
                            </div>
                        </motion.div>

                        {/* Arrows - Updated to Red-700 */}
                        <button
                            onClick={prevSlide}
                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-xl text-red-700 hover:bg-red-700 hover:text-white transition-all opacity-0 group-hover:opacity-100 z-10 hidden md:block"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-xl text-red-700 hover:bg-red-700 hover:text-white transition-all opacity-0 group-hover:opacity-100 z-10 hidden md:block"
                        >
                            <ChevronRight size={24} />
                        </button>

                        {/* Dots - Updated to Red-700 and Amber-200 */}
                        <div className="flex justify-center gap-3 mt-6">
                            {transformationImages.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-10 bg-red-700' : 'w-2 bg-amber-200 hover:bg-amber-300'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-2xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                                The NutriVance Approach to <span className="text-red-700">Real Growth</span>
                            </h3>
                            <p className="text-gray-600 text-lg">
                                We focus on metabolic health and hormonal balance to ensure your results aren't just visible, but permanent.
                            </p>
                        </div>

                        <ul className="grid grid-cols-1 gap-4">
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
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-start gap-3 text-gray-700 text-lg font-medium"
                                >
                                    {/* Icon updated to Amber-500 (Gold) */}
                                    <CheckCircle2 className="text-amber-500 w-6 h-6 mt-1 flex-shrink-0" />
                                    <span>{item}</span>
                                </motion.li>
                            ))}
                        </ul>

                        <div className="pt-6 border-t border-amber-100">
                            <p className="text-red-700 text-sm mb-4 font-bold uppercase tracking-widest">
                                100+ Successful Transformations
                            </p>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                /* Button updated to Red-700 with Amber shadow */
                                className="w-full sm:w-auto bg-red-700 text-white px-10 py-4 rounded-xl font-extrabold shadow-xl shadow-amber-200/50 hover:bg-red-800 transition-all duration-300"
                            >
                                Start Your Transformation
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Transformation;