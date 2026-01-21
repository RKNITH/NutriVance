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
                        Contact Us
                    </span>

                    <h2 className="mt-2 text-2xl md:text-4xl font-bold text-gray-900">
                        Start Your Health Journey with NutriVance
                    </h2>

                    <p className="mt-4 text-gray-600 text-base md:text-lg">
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
                        className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition block"
                    >
                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-100">
                            <Phone className="text-emerald-600" size={22} />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">
                            Call Us
                        </h3>
                        <p className="mt-2 text-sm text-gray-600">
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
                        className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition block"
                    >
                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-100">
                            <MessageCircle className="text-emerald-600" size={22} />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">
                            WhatsApp
                        </h3>
                        <p className="mt-2 text-sm text-gray-600">
                            Chat for quick consultation
                        </p>
                    </motion.a>

                    {/* Email */}
                    <motion.a
                        href="mailto:support@nutrivancehealth.com"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition block"
                    >
                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-100">
                            <Mail className="text-emerald-600" size={22} />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">
                            Email Us
                        </h3>
                        <p className="mt-2 text-sm text-gray-600">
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
                        className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition block"
                    >
                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-100">
                            <Globe className="text-emerald-600" size={22} />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">
                            Website
                        </h3>
                        <p className="mt-2 text-sm text-gray-600">
                            www.abc.com
                        </p>
                    </motion.a>

                </div>
            </div>
        </section>
    );
};

export default Contact;
