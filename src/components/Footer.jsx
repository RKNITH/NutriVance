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
        <footer className="bg-gray-50 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 py-14">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    {/* Brand */}
                    <div>
                        <div
                            className="cursor-pointer transition-transform duration-300 hover:scale-105"
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        >
                            <img
                                src={logo}
                                alt="NutriVance Logo"
                                className="h-10 md:h-12 w-10 md:w-12 rounded-full object-cover border-2 border-emerald-100 shadow-sm"
                            />
                        </div>
                        <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                            NutriVance is a nutrition and wellness platform offering
                            science-based, honest, and sustainable guidance to support
                            long-term health and everyday wellbeing.
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
                            Contact
                        </h4>

                        <div className="mt-4 space-y-3 text-sm text-gray-600">
                            <div className="flex items-center gap-3">
                                <Phone size={16} className="text-emerald-600" />
                                <span>+91 91234 56780</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Mail size={16} className="text-emerald-600" />
                                <span>support@nutrivancehealth.com</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Globe size={16} className="text-emerald-600" />
                                <span>www.abc.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
                            Follow Us
                        </h4>

                        <div className="mt-4 flex gap-4">
                            <a
                                href="https://www.facebook.com/nutrivancehealth"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full bg-white border border-gray-200 hover:bg-emerald-50 transition"
                            >
                                <Facebook size={18} className="text-emerald-600" />
                            </a>

                            <a
                                href="https://www.instagram.com/nutrivancehealth"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full bg-white border border-gray-200 hover:bg-emerald-50 transition"
                            >
                                <Instagram size={18} className="text-emerald-600" />
                            </a>

                            <a
                                href="https://www.youtube.com/@nutrivancehealth"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full bg-white border border-gray-200 hover:bg-emerald-50 transition"
                            >
                                <Youtube size={18} className="text-emerald-600" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-10 pt-6 border-t border-gray-200 text-center text-sm text-gray-500">
                    © {new Date().getFullYear()} NutriVance. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
