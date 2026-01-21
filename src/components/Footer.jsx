import {
    Phone,
    Mail,
    Globe,
    Facebook,
    Instagram,
    Youtube,
} from "lucide-react";

import logo from "../assets/logo.jpeg";

const Footer = () => {
    return (
        /* Switched to a slightly warmer gray-50 for a premium feel */
        <footer className="bg-amber-50/20 border-t border-amber-100">
            <div className="max-w-7xl mx-auto px-4 py-14">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    {/* Brand */}
                    <div>
                        <div
                            className="cursor-pointer transition-transform duration-300 hover:scale-105 inline-block"
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        >
                            <img
                                src={logo}
                                alt="NutriVance Logo"
                                /* Updated border to Crimson Red */
                                className="h-12 w-12 rounded-full object-cover border-2 border-red-700 shadow-md"
                            />
                        </div>
                        <p className="mt-4 text-sm text-gray-700 leading-relaxed font-medium">
                            NutriVance is a nutrition and wellness platform offering
                            science-based, honest, and sustainable guidance to support
                            long-term health and everyday wellbeing.
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-xs font-black text-gray-900 uppercase tracking-[0.2em]">
                            Contact
                        </h4>

                        <div className="mt-6 space-y-4 text-sm text-gray-700">
                            <div className="flex items-center gap-3 hover:text-red-700 transition-colors cursor-default">
                                <Phone size={18} className="text-red-700" />
                                <span className="font-semibold">+91 91234 56780</span>
                            </div>

                            <div className="flex items-center gap-3 hover:text-red-700 transition-colors cursor-default">
                                <Mail size={18} className="text-red-700" />
                                <span className="font-semibold">support@nutrivancehealth.com</span>
                            </div>

                            <div className="flex items-center gap-3 hover:text-red-700 transition-colors cursor-default">
                                <Globe size={18} className="text-red-700" />
                                <span className="font-semibold">www.abc.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="text-xs font-black text-gray-900 uppercase tracking-[0.2em]">
                            Follow Us
                        </h4>

                        <div className="mt-6 flex gap-4">
                            <a
                                href="https://www.facebook.com/nutrivancehealth"
                                target="_blank"
                                rel="noopener noreferrer"
                                /* Hover effect switches to Gold/Amber */
                                className="p-2.5 rounded-xl bg-white border border-amber-200 hover:bg-amber-500 hover:text-white transition-all duration-300 shadow-sm"
                            >
                                <Facebook size={20} className="text-amber-600 group-hover:text-white" />
                            </a>

                            <a
                                href="https://www.instagram.com/nutrivancehealth"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 rounded-xl bg-white border border-amber-200 hover:bg-amber-500 hover:text-white transition-all duration-300 shadow-sm"
                            >
                                <Instagram size={20} className="text-amber-600 group-hover:text-white" />
                            </a>

                            <a
                                href="https://www.youtube.com/@nutrivancehealth"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 rounded-xl bg-white border border-amber-200 hover:bg-amber-500 hover:text-white transition-all duration-300 shadow-sm"
                            >
                                <Youtube size={20} className="text-amber-600 group-hover:text-white" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-14 pt-8 border-t border-amber-100 text-center text-xs font-bold text-gray-500 uppercase tracking-widest">
                    © {new Date().getFullYear()} NutriVance. Designed for Performance.
                </div>
            </div>
        </footer>
    );
};

export default Footer;