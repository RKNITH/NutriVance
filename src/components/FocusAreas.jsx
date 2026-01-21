import { motion } from "framer-motion";
import {
    Apple,
    Activity,
    Brain,
    Smile,
    Heart,
} from "lucide-react";

const focusAreas = [
    {
        icon: Apple,
        title: "Balanced & Practical Nutrition",
        desc: "Simple meal planning that supports energy, health, and daily routines without restriction or confusion.",
        color: "red"
    },
    {
        icon: Activity,
        title: "Hormonal & Metabolic Balance",
        desc: "Nutrition strategies to support PCOS, thyroid, diabetes, and overall metabolic health.",
        color: "amber"
    },
    {
        icon: Brain,
        title: "Lifestyle & Routine Optimization",
        desc: "Aligning nutrition with sleep, work schedules, stress levels, and everyday habits.",
        color: "red"
    },
    {
        icon: Smile,
        title: "Emotional Well-Being",
        desc: "Encouraging a healthy relationship with food, confidence, and sustainable mindset shifts.",
        color: "amber"
    },
    {
        icon: Heart,
        title: "Long-Term Habit Building",
        desc: "Helping clients build habits that support health goals and remain consistent for life.",
        color: "red"
    },
];

const FocusAreas = () => {
    return (
        <section
            id="focus-areas"
            /* Background changed from emerald-50 to a soft amber-50 for a warmer, premium feel */
            className="py-20 bg-amber-50/40"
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
                    <span className="text-sm font-extrabold text-red-700 uppercase tracking-[0.2em]">
                        Core Focus Areas
                    </span>

                    <h2 className="mt-2 text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                        A <span className="text-red-700">Holistic Approach</span> to Health
                    </h2>

                    <p className="mt-6 text-gray-700 text-lg md:text-xl leading-relaxed">
                        NutriVance focuses on more than just food — we address nutrition,
                        lifestyle, emotional health, and long-term habit formation to
                        support sustainable wellbeing.
                    </p>
                </motion.div>

                {/* Focus Cards */}
                <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {focusAreas.map((item, index) => {
                        const Icon = item.icon;
                        const isRed = item.color === "red";

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="p-8 bg-white rounded-3xl border border-amber-100/50 shadow-sm hover:shadow-2xl hover:shadow-red-100 transition-all duration-300 group"
                            >
                                <div className={`flex items-center justify-center w-14 h-14 rounded-2xl transition-all duration-300 ${isRed
                                        ? "bg-red-50 text-red-700 group-hover:bg-red-700 group-hover:text-white"
                                        : "bg-amber-100 text-amber-600 group-hover:bg-amber-500 group-hover:text-white"
                                    }`}>
                                    <Icon size={28} />
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-gray-900">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-gray-600 leading-relaxed">
                                    {item.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FocusAreas;