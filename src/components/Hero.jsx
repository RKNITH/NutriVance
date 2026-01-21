import { motion } from "framer-motion";
import { CheckCircle, MessageCircle } from "lucide-react";

const Hero = () => {
    return (
        <section className="pt-28 pb-20 bg-gradient-to-b from-emerald-50 to-white">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
                        Science-Based Nutrition for
                        <span className="text-emerald-600"> Sustainable Health</span>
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
                            <div key={index} className="flex items-center gap-3 text-gray-700">
                                <CheckCircle className="text-emerald-600" size={20} />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-white font-medium hover:bg-emerald-700 transition"
                        >
                            Start Your Health Journey
                        </a>

                        <a
                            href="https://wa.me/919123456780"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600 px-6 py-3 text-emerald-600 font-medium hover:bg-emerald-50 transition"
                        >
                            <MessageCircle size={18} className="text-emerald-600" />
                            WhatsApp Consultation
                        </a>
                    </div>
                </motion.div>

                {/* Right Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex justify-center bg-gradient-to-b from-emerald-50 to-white p-4 rounded-3xl"
                >
                    <img
                        src="http://images.huffingtonpost.com/2016-06-23-1466709798-3861111-FITNESSWOMAN.jpg"
                        alt="Healthy nutrition and lifestyle"
                        className="w-full md:w-[400px] lg:w-[450px] 
               h-64 sm:h-80 md:h-96 lg:h-[500px] 
               rounded-3xl object-contain"
                    />

                </motion.div>



            </div>
        </section>
    );
};

export default Hero;
