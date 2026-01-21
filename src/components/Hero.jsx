import { motion } from "framer-motion";
import { CheckCircle, MessageCircle } from "lucide-react";

const Hero = () => {
    return (
        /* Changed background gradient to use a light Amber/Gold tint to match logo wings */
        <section className="pt-28 pb-20 bg-gradient-to-b from-amber-50/50 to-white">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                        Science-Based Nutrition for
                        {/* Text changed to Red-700 to match the NutriVance font color */}
                        <span className="text-red-700"> Sustainable Health</span>
                    </h1>

                    <p className="mt-6 text-gray-600 text-base md:text-lg max-w-xl">
                        NutriVance helps you achieve lasting wellness through personalized
                        meal plans, practical lifestyle coaching, and honest nutrition
                        guidance designed for real life.
                    </p>

                    {/* Bullet Points */}
                    <div className="mt-6 space-y-3">
                        {[
                            "No crash diets or shortcuts",
                            "Personalized & holistic programs",
                            "Support for fat loss, PCOS, thyroid & diabetes",
                        ].map((item, index) => (
                            <div key={index} className="flex items-center gap-3 text-gray-700 font-medium">
                                {/* Icon changed to Amber-500 to match the gold fist/lightning */}
                                <CheckCircle className="text-amber-500" size={20} />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <a
                            href="#contact"
                            /* Primary button is now Red-700 with a subtle gold shadow */
                            className="inline-flex items-center justify-center rounded-xl bg-red-700 px-6 py-4 text-white font-bold shadow-lg shadow-amber-200 hover:bg-red-800 transition-all transform hover:-translate-y-1"
                        >
                            Start Your Health Journey
                        </a>

                        <a
                            href="https://wa.me/919123456780"
                            target="_blank"
                            rel="noopener noreferrer"
                            /* Secondary button uses Red border to maintain the bold branding */
                            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-red-700 px-6 py-4 text-red-700 font-bold hover:bg-red-50 transition-all transform hover:-translate-y-1"
                        >
                            <MessageCircle size={18} className="text-red-700" />
                            WhatsApp Consultation
                        </a>
                    </div>
                </motion.div>

                {/* Right Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    /* Background container now uses gold gradient glow */
                    className="flex justify-center bg-gradient-to-tr from-amber-100/40 to-white p-6 rounded-3xl"
                >
                    <img
                        src="http://images.huffingtonpost.com/2016-06-23-1466709798-3861111-FITNESSWOMAN.jpg"
                        alt="Healthy nutrition and lifestyle"
                        className="w-full md:w-[400px] lg:w-[450px] 
                               h-64 sm:h-80 md:h-96 lg:h-[500px] 
                               rounded-3xl object-contain shadow-2xl"
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;