import { useEffect } from "react";
import { Toaster } from "sonner";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navigation } from "./components/Navigation";
import { CustomCursor } from "./components/CustomCursor";
import { ParticleField } from "./components/ParticleField";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Works } from "./sections/Works";
import { Services } from "./sections/Services";
import { FAQ } from "./sections/FAQ";
import { Testimonials } from "./sections/Testimonials";
import { Experience } from "./sections/Experience";
import { Blog } from "./sections/Blog";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Refresh ScrollTrigger after initial render
    // Note: title and lang are set statically in index.html for SEO crawlers
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      {/* Toaster for notifications */}
      <Toaster theme="dark" position="bottom-right" />

      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Custom cursor */}
      <CustomCursor />

      {/* Particle field */}
      <ParticleField />

      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <main aria-label="Yatharth Mishra Portfolio">
        <Hero />
        <About />
        <Experience />
        <Works />
        <Services />
        <FAQ />
        <Testimonials />
        <Blog />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default App;
