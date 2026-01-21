import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    // Function to handle smooth scrolling
    const handleScroll = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
        setOpen(false); // close mobile menu after click
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

                {/* Logo */}
                <div className="text-xl font-bold text-emerald-600 cursor-pointer relative
                transition-all duration-300 hover:text-emerald-400
                hover:glow">
                    Nutri<span className="text-gray-900 hover:text-emerald-400">Vance</span>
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
                        <div className="flex items-center justify-between px-4 py-4 border-b">
                            <div className="text-lg font-bold text-emerald-600">
                                Nutri<span className="text-gray-900">Vance</span>
                            </div>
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
