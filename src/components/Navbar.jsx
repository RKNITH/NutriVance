import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
// Import your logo
import logo from "../assets/logo.jpeg";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    const handleScroll = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
        setOpen(false);
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">

                {/* Logo Image */}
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

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
                    <button onClick={() => handleScroll("about")} className="hover:text-emerald-600 transition">About</button>
                    <button onClick={() => handleScroll("founder")} className="hover:text-emerald-600 transition">Founder</button>
                    <button onClick={() => handleScroll("services")} className="hover:text-emerald-600 transition">Services</button>
                    <button onClick={() => handleScroll("contact")} className="hover:text-emerald-600 transition">Contact</button>

                    <a
                        href="tel:+919123456780"
                        className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-full hover:bg-emerald-700 transition"
                    >
                        <Phone size={16} />
                        Call Now
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-gray-800"
                    onClick={() => setOpen(true)}
                >
                    <Menu size={26} />
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.25 }}
                        className="md:hidden absolute top-0 left-0 w-full bg-white shadow-lg"
                    >
                        <div className="flex items-center justify-between px-4 py-3 border-b">
                            {/* Logo in Mobile Menu */}
                            <img
                                src={logo}
                                alt="NutriVance Logo"
                                className="h-10 w-auto object-contain"
                            />
                            <button onClick={() => setOpen(false)}>
                                <X size={26} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-6 px-6 py-8 text-gray-700 font-medium">
                            <button onClick={() => handleScroll("about")}>About</button>
                            <button onClick={() => handleScroll("founder")}>Founder</button>
                            <button onClick={() => handleScroll("services")}>Services</button>
                            <button onClick={() => handleScroll("contact")}>Contact</button>

                            <a
                                href="tel:+919123456780"
                                className="mt-4 flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-xl hover:bg-emerald-700 transition"
                            >
                                <Phone size={18} />
                                Call Now
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;