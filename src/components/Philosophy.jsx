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
                    {/* Label updated to Red-700 */}
                    <span className="text-sm font-extrabold text-red-700 uppercase tracking-[0.2em]">
                        Our Philosophy
                    </span>

                    {/* Heading updated to Black/ExtraBold */}
                    <h2 className="mt-2 text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                        Sustainable <span className="text-red-700">Transformation</span>
                    </h2>

                    <p className="mt-6 text-gray-600 text-lg md:text-xl leading-relaxed">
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
                        /* Added hover shadow in Red */
                        className="p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-red-50 transition-all group"
                    >
                        <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center group-hover:bg-red-700 transition-colors">
                            <RefreshCcw className="text-red-700 group-hover:text-white transition-colors" size={32} />
                        </div>
                        <h3 className="mt-6 text-xl font-bold text-gray-900">
                            Real-Life Friendly
                        </h3>
                        <p className="mt-3 text-gray-600 leading-relaxed">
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
                        /* Added hover shadow in Amber/Gold */
                        className="p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-amber-50 transition-all group"
                    >
                        <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center group-hover:bg-amber-500 transition-colors">
                            <ShieldCheck className="text-amber-600 group-hover:text-white transition-colors" size={32} />
                        </div>
                        <h3 className="mt-6 text-xl font-bold text-gray-900">
                            Honest & Safe Guidance
                        </h3>
                        <p className="mt-3 text-gray-600 leading-relaxed">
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
                        className="p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-red-50 transition-all group"
                    >
                        <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center group-hover:bg-red-700 transition-colors">
                            <TrendingUp className="text-red-700 group-hover:text-white transition-colors" size={32} />
                        </div>
                        <h3 className="mt-6 text-xl font-bold text-gray-900">
                            Long-Term Results
                        </h3>
                        <p className="mt-3 text-gray-600 leading-relaxed">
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