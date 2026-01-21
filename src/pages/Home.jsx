import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Founder from "../components/Founder";
import Philosophy from "../components/Philosophy";
import FocusAreas from "../components/FocusAreas";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Transformation from "../components/Transformation";

const Home = () => {
    return (
        <div className="w-full overflow-x-hidden">
            {/* Navabr section */}
            <Navbar />
            {/* Hero Section */}
            <Hero />

            {/* Comparision */}
            <Transformation />

            {/* About Section */}
            <About />

            {/* Founder Section */}
            <Founder />

            {/* Philosophy Section */}
            <Philosophy />

            {/* Focus Areas */}
            <FocusAreas />

            {/* Services */}
            <Services />

            {/* Contact */}
            <Contact />

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default Home;
