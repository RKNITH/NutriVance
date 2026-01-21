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
                    <h2 className="text-2xl md:text-4xl font-bold text-gray-900">
                        About <span className="text-emerald-600">NutriVance</span>
                    </h2>

                    <p className="mt-4 text-gray-600 text-base md:text-lg">
                        NutriVance is a nutrition and wellness platform offering simple,
                        science-based guidance for everyday wellbeing and long-term health.
                        We support individuals through personalized meal plans, regular
                        follow-ups, and practical lifestyle coaching.
                    </p>
                </motion.div>

                {/* Content Grid */}
                <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Card 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition"
                    >
                        <Leaf className="text-emerald-600" size={32} />
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">
                            Science-Based Nutrition
                        </h3>
                        <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                            Every recommendation is backed by proven nutrition science —
                            no myths, no fads, and no unsafe shortcuts.
                        </p>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition"
                    >
                        <HeartPulse className="text-emerald-600" size={32} />
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">
                            Holistic Wellbeing
                        </h3>
                        <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                            We focus not just on food, but also on lifestyle, routine,
                            emotional balance, and long-term health outcomes.
                        </p>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition"
                    >
                        <Target className="text-emerald-600" size={32} />
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">
                            Sustainable Results
                        </h3>
                        <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                            Our goal is lasting change — helping clients build healthy habits
                            they can maintain confidently for life.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
