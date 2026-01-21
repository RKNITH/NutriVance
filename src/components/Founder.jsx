import React from "react";
import { motion } from "framer-motion";
import { Award, UserCheck, ClipboardList } from "lucide-react";

// IMPORT YOUR IMAGE - This ensures it works on Vercel
import founderImg from "../assets/founder.jpeg";

const Founder = () => {
    return (
        <section
            id="founder"
            className="py-20 bg-emerald-50"
        >
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Founder Image */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-center"
                >
                    <div className="bg-white p-3 rounded-3xl shadow-xl w-full max-w-md md:max-w-none">
                        <img
                            src={founderImg}
                            alt="NutriVance Founder"
                            className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover rounded-2xl"
                        />
                    </div>
                </motion.div>

                {/* Founder Content */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-sm font-semibold text-emerald-600 uppercase tracking-widest">
                        Meet the Founder
                    </span>

                    <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                        Expertise Built on <span className="text-emerald-600">Science & Care</span>
                    </h2>

                    <div className="mt-6 space-y-4 text-gray-600 text-lg leading-relaxed">
                        <p>
                            Hi, I’m the founder of NutriVance — a certified nutrition professional
                            with over a decade of experience. I’ve dedicated my career to
                            helping individuals achieve real, lasting health through practical,
                            science-backed guidance.
                        </p>

                        <p>
                            My approach isn't about restriction; it's about <strong>empowerment</strong>.
                            I help you build realistic nutrition strategies that fit your
                            modern routine, supporting improvements in confidence, energy,
                            and long-term wellness.
                        </p>
                    </div>

                    {/* Highlights */}
                    <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-emerald-200">
                        <div className="flex flex-col items-start">
                            <div className="bg-emerald-100 p-2 rounded-lg">
                                <Award className="text-emerald-600" size={24} />
                            </div>
                            <p className="mt-3 text-sm text-gray-800 font-bold uppercase tracking-tight">
                                10+ Years
                            </p>
                            <p className="text-xs text-gray-500">Industry Expertise</p>
                        </div>

                        <div className="flex flex-col items-start">
                            <div className="bg-emerald-100 p-2 rounded-lg">
                                <UserCheck className="text-emerald-600" size={24} />
                            </div>
                            <p className="mt-3 text-sm text-gray-800 font-bold uppercase tracking-tight">
                                Certified
                            </p>
                            <p className="text-xs text-gray-500">Nutrition Specialist</p>
                        </div>

                        <div className="flex flex-col items-start">
                            <div className="bg-emerald-100 p-2 rounded-lg">
                                <ClipboardList className="text-emerald-600" size={24} />
                            </div>
                            <p className="mt-3 text-sm text-gray-800 font-bold uppercase tracking-tight">
                                Personalized
                            </p>
                            <p className="text-xs text-gray-500">Curated Programs</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Founder;