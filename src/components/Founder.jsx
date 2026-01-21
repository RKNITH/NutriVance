import React from "react";
import { motion } from "framer-motion";
import { Award, UserCheck, ClipboardList } from "lucide-react";

// IMPORT YOUR IMAGE - This ensures it works on Vercel
import founderImg from "../assets/founder.jpeg";

const Founder = () => {
    return (
        <section
            id="founder"
            /* Background changed to a very light Amber tint */
            className="py-20 bg-amber-50/30"
        >
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Founder Image */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-center relative"
                >
                    {/* Decorative Background Element (Logo Wings/Lightning Style) */}
                    <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-amber-400 rounded-tl-3xl hidden md:block"></div>

                    <div className="bg-white p-3 rounded-3xl shadow-2xl w-full max-w-md md:max-w-none z-10 border border-amber-100">
                        <img
                            src={founderImg}
                            alt="NutriVance Founder"
                            className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover rounded-2xl"
                        />
                    </div>

                    <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-red-700 rounded-br-3xl hidden md:block"></div>
                </motion.div>

                {/* Founder Content */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Subheading in Crimson Red */}
                    <span className="text-sm font-extrabold text-red-700 uppercase tracking-[0.2em]">
                        Meet the Founder
                    </span>

                    <h2 className="mt-2 text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                        Expertise Built on <span className="text-red-700">Science & Care</span>
                    </h2>

                    <div className="mt-6 space-y-4 text-gray-700 text-lg leading-relaxed">
                        <p>
                            Hi, I’m the founder of NutriVance — a certified nutrition professional
                            with over a decade of experience. I’ve dedicated my career to
                            helping individuals achieve real, lasting health through practical,
                            science-backed guidance.
                        </p>

                        <p>
                            My approach isn't about restriction; it's about <strong className="text-red-700">empowerment</strong>.
                            I help you build realistic nutrition strategies that fit your
                            modern routine, supporting improvements in confidence, energy,
                            and high-performance wellness.
                        </p>
                    </div>

                    {/* Highlights - Updated to Red/Gold theme */}
                    <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-amber-200">
                        <div className="flex flex-col items-start group">
                            <div className="bg-red-50 p-3 rounded-xl group-hover:bg-red-700 transition-colors">
                                <Award className="text-red-700 group-hover:text-white" size={24} />
                            </div>
                            <p className="mt-3 text-sm text-gray-900 font-black uppercase tracking-tight">
                                10+ Years
                            </p>
                            <p className="text-xs text-gray-500 font-medium">Industry Expertise</p>
                        </div>

                        <div className="flex flex-col items-start group">
                            <div className="bg-amber-100 p-3 rounded-xl group-hover:bg-amber-500 transition-colors">
                                <UserCheck className="text-amber-600 group-hover:text-white" size={24} />
                            </div>
                            <p className="mt-3 text-sm text-gray-900 font-black uppercase tracking-tight">
                                Certified
                            </p>
                            <p className="text-xs text-gray-500 font-medium">Nutrition Specialist</p>
                        </div>

                        <div className="flex flex-col items-start group">
                            <div className="bg-red-50 p-3 rounded-xl group-hover:bg-red-700 transition-colors">
                                <ClipboardList className="text-red-700 group-hover:text-white" size={24} />
                            </div>
                            <p className="mt-3 text-sm text-gray-900 font-black uppercase tracking-tight">
                                Personalized
                            </p>
                            <p className="text-xs text-gray-500 font-medium">Curated Programs</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Founder;