import { useLayoutEffect } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import ContactSection from "./components/ContactSection.jsx";
import LandingSections from "./components/LandingSections.jsx";
import HeroSection from "./components/HeroSection.jsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useLayoutEffect(() => {
    let active = true;
    const refresh = () => {
      if (active) ScrollTrigger.refresh();
    };
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    const refreshFrame = requestAnimationFrame(refresh);

    return () => {
      active = false;
      cancelAnimationFrame(refreshFrame);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">
          <HeroSection />
          <LandingSections />
          <ContactSection />
        </main>
        <SiteFooter />
      </>
    </LazyMotion>
  );
}
