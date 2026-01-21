import { motion } from "framer-motion";
import { Leaf, HeartPulse, Target } from "lucide-react";

const About = () => {
    return (
        <section
            id="about"
            className="py-20 bg-white"
        >
            <div className="max-w-7xl mx-auto px-4">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                        About <span className="text-red-700">NutriVance</span>
                    </h2>

                    <p className="mt-6 text-gray-600 text-lg md:text-xl leading-relaxed border-l-4 border-amber-400 pl-6">
                        NutriVance is a premium nutrition and wellness platform offering
                        science-based guidance for elite wellbeing. We empower individuals
                        through personalized strategies that deliver high-performance health
                        and long-term sustainability.
                    </p>
                </motion.div>

                {/* Content Grid */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Card 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-red-50 transition-all group"
                    >
                        <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center group-hover:bg-red-700 transition-colors">
                            <Leaf className="text-red-700 group-hover:text-white transition-colors" size={32} />
                        </div>
                        <h3 className="mt-6 text-xl font-bold text-gray-900">
                            Science-Based Nutrition
                        </h3>
                        <p className="mt-3 text-gray-600 leading-relaxed">
                            Every recommendation is backed by proven nutrition science—using
                            rigorous standards to ensure no myths, fads, or unsafe shortcuts.
                        </p>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-amber-50 transition-all group"
                    >
                        <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center group-hover:bg-amber-500 transition-colors">
                            <HeartPulse className="text-amber-500 group-hover:text-white transition-colors" size={32} />
                        </div>
                        <h3 className="mt-6 text-xl font-bold text-gray-900">
                            Holistic Wellbeing
                        </h3>
                        <p className="mt-3 text-gray-600 leading-relaxed">
                            We focus not just on food, but on metabolic routine,
                            lifestyle intensity, and achieving total emotional balance.
                        </p>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-red-50 transition-all group"
                    >
                        <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center group-hover:bg-red-700 transition-colors">
                            <Target className="text-red-700 group-hover:text-white transition-colors" size={32} />
                        </div>
                        <h3 className="mt-6 text-xl font-bold text-gray-900">
                            Sustainable Results
                        </h3>
                        <p className="mt-3 text-gray-600 leading-relaxed">
                            Our goal is permanent transformation—building the strength and
                            habits you need to maintain your peak health for life.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;