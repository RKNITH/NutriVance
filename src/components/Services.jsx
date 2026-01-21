import { motion } from "framer-motion";
import {
    Scale,
    Activity,
    HeartPulse,
    Droplets,
    Baby,
    Users,
    Salad,
    ShieldPlus,
} from "lucide-react";

const services = [
    {
        icon: Scale,
        title: "Fat Loss & Weight Management",
        desc: "Sustainable, science-based nutrition plans designed for healthy fat loss — no crash diets or extreme restrictions.",
        color: "red"
    },
    {
        icon: Activity,
        title: "PCOS / PCOD Nutrition Support",
        desc: "Hormone-friendly meal planning to help manage symptoms, improve cycles, and support overall hormonal balance.",
        color: "amber"
    },
    {
        icon: HeartPulse,
        title: "Thyroid Nutrition Guidance",
        desc: "Personalized nutrition strategies to support metabolism, energy levels, and thyroid balance.",
        color: "red"
    },
    {
        icon: Droplets,
        title: "Diabetes & Prediabetes Care",
        desc: "Blood sugar-friendly nutrition plans combined with lifestyle coaching for long-term control and prevention.",
        color: "amber"
    },
    {
        icon: ShieldPlus,
        title: "Cholesterol & Heart Health",
        desc: "Nutrition strategies focused on improving lipid profile, heart health, and overall cardiovascular wellness.",
        color: "red"
    },
    {
        icon: Salad,
        title: "Chronic Health Conditions",
        desc: "Support for fatty liver, hypertension, gout, acidity, digestive issues, and other chronic conditions.",
        color: "amber"
    },
    {
        icon: Baby,
        title: "Women’s & Post-Pregnancy Nutrition",
        desc: "Safe and supportive nutrition plans for recovery, strength, hormonal health, and long-term wellbeing.",
        color: "red"
    },
    {
        icon: Users,
        title: "Kids, Teens & Family Nutrition",
        desc: "Guidance for healthy growth, immunity, balanced eating habits, and lifestyle nutrition for all age groups.",
        color: "amber"
    },
];

const Services = () => {
    return (
        <section
            id="services"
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
                    <span className="text-sm font-extrabold text-red-700 uppercase tracking-[0.2em]">
                        Services Offered
                    </span>

                    <h2 className="mt-2 text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                        Personalized Nutrition for <span className="text-red-700">Every Life Stage</span>
                    </h2>

                    <p className="mt-6 text-gray-600 text-lg md:text-xl leading-relaxed">
                        Every NutriVance program is customized based on body type, daily
                        routine, medical background, and long-term health goals.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        const isRed = service.color === "red";

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                className={`p-8 rounded-3xl border border-gray-100 shadow-sm transition-all duration-300 group ${isRed
                                        ? "hover:shadow-red-100 hover:shadow-2xl hover:border-red-100"
                                        : "hover:shadow-amber-100 hover:shadow-2xl hover:border-amber-100"
                                    }`}
                            >
                                {/* Icon Container with Dynamic Branding */}
                                <div className={`flex items-center justify-center w-14 h-14 rounded-2xl transition-colors duration-300 ${isRed
                                        ? "bg-red-50 text-red-700 group-hover:bg-red-700 group-hover:text-white"
                                        : "bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white"
                                    }`}>
                                    <Icon size={28} />
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-gray-900">
                                    {service.title}
                                </h3>

                                <p className="mt-3 text-gray-600 leading-relaxed">
                                    {service.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Services;