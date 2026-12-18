import { MotionConfig } from "framer-motion";
import About from "../components/About";
import AnimatedBackground from "../components/AnimatedBackground";
// import Certifications from "../components/Certifications";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import ScrollProgress from "../components/ScrollProgress";
import TechStack from "../components/TechStack";
import Cursor from "../components/fx/Cursor";
import SmoothScroll from "../components/fx/SmoothScroll";

const Index = () => {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="relative min-h-screen bg-background text-foreground">
          <a
            href="#main"
            className="sr-only z-[200] rounded-full bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
          <ScrollProgress />
          <AnimatedBackground />
          <Cursor />
          <Navbar />
          <main id="main">
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <Experience />
            {/* <Certifications /> */}
            <Contact />
          </main>
          <Footer />
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
};

export default Index;
