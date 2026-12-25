import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import CurrentPositions from "@/components/CurrentPositions";
import Services from "@/components/Services";
import FaqSection from "@/components/FaqSection";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ScrollProgress from "@/components/ScrollProgress";
import LazyChatWidget from "@/components/LazyChatWidget";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <CurrentPositions />
        <Services />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <FaqSection />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <LazyChatWidget />
    </>
  );
}
