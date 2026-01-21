import { motion } from "framer-motion";
import { RefreshCcw, ShieldCheck, TrendingUp } from "lucide-react";

const Philosophy = () => {
    return (
        <section
            id="philosophy"
            className="py-20 bg-white"
        >
            <div className="max-w-7xl mx-auto px-4">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl"
                >
                    <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">
                        Our Philosophy
                    </span>

                    <h2 className="mt-2 text-2xl md:text-4xl font-bold text-gray-900">
                        Sustainable Transformation
                    </h2>

                    <p className="mt-4 text-gray-600 text-base md:text-lg">
                        No shortcuts. No extreme diets. Just smart nutrition that fits real
                        life — designed to support your body, routine, and long-term health.
                    </p>
                </motion.div>

                {/* Philosophy Cards */}
                <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Card 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition"
                    >
                        <RefreshCcw className="text-emerald-600" size={32} />
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">
                            Real-Life Friendly
                        </h3>
                        <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                            Nutrition plans that work with your daily routine — not against
                            it. Simple, practical, and easy to follow.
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
                        <ShieldCheck className="text-emerald-600" size={32} />
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">
                            Honest & Safe Guidance
                        </h3>
                        <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                            No false promises or risky approaches. Every recommendation is
                            transparent, ethical, and science-backed.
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
                        <TrendingUp className="text-emerald-600" size={32} />
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">
                            Long-Term Results
                        </h3>
                        <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                            The goal isn’t temporary change — it’s building healthy habits
                            that clients can maintain confidently for life.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Philosophy;
