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
    },
    {
        icon: Activity,
        title: "Hormonal & Metabolic Balance",
        desc: "Nutrition strategies to support PCOS, thyroid, diabetes, and overall metabolic health.",
    },
    {
        icon: Brain,
        title: "Lifestyle & Routine Optimization",
        desc: "Aligning nutrition with sleep, work schedules, stress levels, and everyday habits.",
    },
    {
        icon: Smile,
        title: "Emotional Well-Being",
        desc: "Encouraging a healthy relationship with food, confidence, and sustainable mindset shifts.",
    },
    {
        icon: Heart,
        title: "Long-Term Habit Building",
        desc: "Helping clients build habits that support health goals and remain consistent for life.",
    },
];

const FocusAreas = () => {
    return (
        <section
            id="focus-areas"
            className="py-20 bg-emerald-50"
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
                        Core Focus Areas
                    </span>

                    <h2 className="mt-2 text-2xl md:text-4xl font-bold text-gray-900">
                        A Holistic Approach to Health
                    </h2>

                    <p className="mt-4 text-gray-600 text-base md:text-lg">
                        NutriVance focuses on more than just food — we address nutrition,
                        lifestyle, emotional health, and long-term habit formation to
                        support sustainable wellbeing.
                    </p>
                </motion.div>

                {/* Focus Cards */}
                <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {focusAreas.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition"
                            >
                                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-100">
                                    <Icon className="text-emerald-600" size={24} />
                                </div>

                                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-gray-600 text-sm leading-relaxed">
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
