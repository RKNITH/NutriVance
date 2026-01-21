import { motion } from "framer-motion";
import {
    Phone,
    Mail,
    MessageCircle,
    Globe,
} from "lucide-react";

const Contact = () => {
    return (
        <section
            id="contact"
            /* Background updated to match the Focus Areas subtle amber warmth */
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
                        Contact Us
                    </span>

                    <h2 className="mt-2 text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                        Start Your Health Journey with <span className="text-red-700">NutriVance</span>
                    </h2>

                    <p className="mt-6 text-gray-700 text-lg md:text-xl leading-relaxed">
                        Have questions or ready to begin? Reach out through your preferred
                        channel — we’re here to guide you every step of the way.
                    </p>
                </motion.div>

                {/* Contact Cards */}
                <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* Call */}
                    <motion.a
                        href="tel:+919123456780"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="p-8 bg-white rounded-3xl border border-amber-100 shadow-sm hover:shadow-2xl hover:shadow-red-100 transition-all group block"
                    >
                        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-red-50 text-red-700 group-hover:bg-red-700 group-hover:text-white transition-all duration-300">
                            <Phone size={24} />
                        </div>
                        <h3 className="mt-6 text-xl font-bold text-gray-900">
                            Call Us
                        </h3>
                        <p className="mt-2 text-gray-600 font-medium">
                            +91 91234 56780
                        </p>
                    </motion.a>

                    {/* WhatsApp */}
                    <motion.a
                        href="https://wa.me/919123456780"
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="p-8 bg-white rounded-3xl border border-amber-100 shadow-sm hover:shadow-2xl hover:shadow-amber-100 transition-all group block"
                    >
                        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                            <MessageCircle size={24} />
                        </div>
                        <h3 className="mt-6 text-xl font-bold text-gray-900">
                            WhatsApp
                        </h3>
                        <p className="mt-2 text-gray-600 font-medium">
                            Quick Consultation
                        </p>
                    </motion.a>

                    {/* Email */}
                    <motion.a
                        href="mailto:support@nutrivancehealth.com"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="p-8 bg-white rounded-3xl border border-amber-100 shadow-sm hover:shadow-2xl hover:shadow-red-100 transition-all group block"
                    >
                        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-red-50 text-red-700 group-hover:bg-red-700 group-hover:text-white transition-all duration-300">
                            <Mail size={24} />
                        </div>
                        <h3 className="mt-6 text-xl font-bold text-gray-900">
                            Email Us
                        </h3>
                        <p className="mt-2 text-sm text-gray-600 truncate font-medium">
                            support@nutrivancehealth.com
                        </p>
                    </motion.a>

                    {/* Website */}
                    <motion.a
                        href="https://www.abc.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="p-8 bg-white rounded-3xl border border-amber-100 shadow-sm hover:shadow-2xl hover:shadow-amber-100 transition-all group block"
                    >
                        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                            <Globe size={24} />
                        </div>
                        <h3 className="mt-6 text-xl font-bold text-gray-900">
                            Website
                        </h3>
                        <p className="mt-2 text-gray-600 font-medium">
                            www.abc.com
                        </p>
                    </motion.a>

                </div>
            </div>
        </section>
    );
};

export default Contact;