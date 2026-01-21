import { motion } from "framer-motion";
import { Award, UserCheck, ClipboardList } from "lucide-react";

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
                    <div className="bg-emerald-50 p-4 rounded-3xl w-full md:w-auto">
                        <img
                            src="https://www.seekpng.com/png/detail/60-604032_old-man-png.png"
                            alt="Founder"
                            className="w-full md:w-auto h-64 sm:h-80 md:h-96 lg:h-[500px] object-cover rounded-3xl"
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
                    <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">
                        Meet the Founder
                    </span>

                    <h2 className="mt-2 text-2xl md:text-4xl font-bold text-gray-900">
                        Founder & Certified Nutrition Expert
                    </h2>

                    <p className="mt-4 text-gray-600 leading-relaxed">
                        Hi, I’m the founder of NutriVance — a certified nutrition professional
                        with over a decade of experience in nutrition and wellness. I’ve
                        dedicated my career to helping individuals achieve real, lasting
                        health through practical, science-backed, and sustainable guidance.
                    </p>

                    <p className="mt-4 text-gray-600 leading-relaxed">
                        I have worked with people across different age groups and health
                        conditions, supporting improvements in confidence, energy, and
                        everyday lifestyle using realistic nutrition strategies that fit
                        modern routines.
                    </p>

                    {/* Highlights */}
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="flex flex-col items-start">
                            <Award className="text-emerald-600" size={28} />
                            <p className="mt-2 text-sm text-gray-700 font-medium">
                                10+ Years Experience
                            </p>
                        </div>

                        <div className="flex flex-col items-start">
                            <UserCheck className="text-emerald-600" size={28} />
                            <p className="mt-2 text-sm text-gray-700 font-medium">
                                Certified Nutritionist
                            </p>
                        </div>

                        <div className="flex flex-col items-start">
                            <ClipboardList className="text-emerald-600" size={28} />
                            <p className="mt-2 text-sm text-gray-700 font-medium">
                                Personalized Programs
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Founder;
