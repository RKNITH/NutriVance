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
        <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">

                {/* Logo Image */}
                <div
                    className="cursor-pointer transition-transform duration-300 hover:scale-105"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                    <img
                        src={logo}
                        alt="NutriVance Logo"
                        /* Changed border to amber-400 to match the gold in your logo */
                        className="h-10 md:h-12 w-10 md:w-12 rounded-full object-cover border-2 border-amber-400 shadow-md"
                    />
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-wide text-gray-800">
                    {/* Hover colors changed to Red-700 to match logo text */}
                    <button onClick={() => handleScroll("about")} className="hover:text-red-700 transition">About</button>
                    <button onClick={() => handleScroll("founder")} className="hover:text-red-700 transition">Founder</button>
                    <button onClick={() => handleScroll("services")} className="hover:text-red-700 transition">Services</button>
                    <button onClick={() => handleScroll("contact")} className="hover:text-red-700 transition">Contact</button>

                    <a
                        href="tel:+919123456780"
                        /* Button changed to Red-700 with Gold shadow */
                        className="flex items-center gap-2 bg-red-700 text-white px-5 py-2 rounded-full hover:bg-red-800 transition shadow-lg shadow-amber-200"
                    >
                        <Phone size={16} />
                        Call Now
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-gray-900"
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
                        className="md:hidden absolute top-0 left-0 w-full bg-white shadow-2xl"
                    >
                        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                            {/* Logo in Mobile Menu */}
                            <img
                                src={logo}
                                alt="NutriVance Logo"
                                className="h-10 w-10 rounded-full object-cover border-2 border-amber-400"
                            />
                            <button onClick={() => setOpen(false)} className="text-gray-900">
                                <X size={26} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-6 px-6 py-8 text-gray-800 font-bold uppercase tracking-wider">
                            <button onClick={() => handleScroll("about")} className="text-left hover:text-red-700">About</button>
                            <button onClick={() => handleScroll("founder")} className="text-left hover:text-red-700">Founder</button>
                            <button onClick={() => handleScroll("services")} className="text-left hover:text-red-700">Services</button>
                            <button onClick={() => handleScroll("contact")} className="text-left hover:text-red-700">Contact</button>

                            <a
                                href="tel:+919123456780"
                                /* Mobile button uses the bold red theme */
                                className="mt-4 flex items-center justify-center gap-2 bg-red-700 text-white py-3 rounded-xl hover:bg-red-800 transition shadow-xl"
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