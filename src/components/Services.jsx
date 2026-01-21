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
    },
    {
        icon: Activity,
        title: "PCOS / PCOD Nutrition Support",
        desc: "Hormone-friendly meal planning to help manage symptoms, improve cycles, and support overall hormonal balance.",
    },
    {
        icon: HeartPulse,
        title: "Thyroid Nutrition Guidance",
        desc: "Personalized nutrition strategies to support metabolism, energy levels, and thyroid balance.",
    },
    {
        icon: Droplets,
        title: "Diabetes & Prediabetes Care",
        desc: "Blood sugar-friendly nutrition plans combined with lifestyle coaching for long-term control and prevention.",
    },
    {
        icon: ShieldPlus,
        title: "Cholesterol & Heart Health",
        desc: "Nutrition strategies focused on improving lipid profile, heart health, and overall cardiovascular wellness.",
    },
    {
        icon: Salad,
        title: "Chronic Health Conditions",
        desc: "Support for fatty liver, hypertension, gout, acidity, digestive issues, and other chronic conditions.",
    },
    {
        icon: Baby,
        title: "Women’s & Post-Pregnancy Nutrition",
        desc: "Safe and supportive nutrition plans for recovery, strength, hormonal health, and long-term wellbeing.",
    },
    {
        icon: Users,
        title: "Kids, Teens & Family Nutrition",
        desc: "Guidance for healthy growth, immunity, balanced eating habits, and lifestyle nutrition for all age groups.",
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
                    <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">
                        Services Offered
                    </span>

                    <h2 className="mt-2 text-2xl md:text-4xl font-bold text-gray-900">
                        Personalized Nutrition for Every Life Stage
                    </h2>

                    <p className="mt-4 text-gray-600 text-base md:text-lg">
                        Every NutriVance program is customized based on body type, daily
                        routine, medical background, and long-term health goals.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                className="p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition"
                            >
                                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-100">
                                    <Icon className="text-emerald-600" size={24} />
                                </div>

                                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                                    {service.title}
                                </h3>

                                <p className="mt-2 text-gray-600 text-sm leading-relaxed">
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
