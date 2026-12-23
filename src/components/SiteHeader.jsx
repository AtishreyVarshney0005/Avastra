import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, m as Motion, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Properties", "#properties"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;

    const context = gsap.context(() => {
      if (!reduceMotion) {
        gsap.fromTo(
          header,
          { autoAlpha: 0, y: -16 },
          { autoAlpha: 1, y: 0, duration: 0.65, ease: "power2.out", clearProps: "transform,opacity,visibility" },
        );
        gsap.fromTo(
          header.querySelectorAll(".site-nav-link, .site-header-cta, .site-header-logo"),
          { autoAlpha: 0, y: -7 },
          { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.055, delay: 0.12, ease: "power2.out", clearProps: "transform,opacity,visibility" },
        );
      }

      ScrollTrigger.create({
        start: 32,
        onEnter: () => setIsScrolled(true),
        onLeaveBack: () => setIsScrolled(false),
      });
    }, header);

    return () => context.revert();
  }, [reduceMotion]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header ref={headerRef} className={`site-header fixed left-3 right-3 top-3 z-50 mx-auto h-[62px] max-w-[1694px] rounded-[31px] border border-white/70 bg-ivory/95 shadow-[0_10px_28px_rgba(7,59,53,0.10)] backdrop-blur-xl sm:left-5 sm:right-5 sm:top-4 lg:left-10 lg:right-10 lg:h-[72px] lg:rounded-[36px] ${isScrolled ? "site-header-scrolled" : ""}`}>
      <div className="relative mx-auto flex h-full items-center justify-between px-5 sm:px-7 lg:px-9">
        <a href="#home" onClick={closeMenu} aria-label="Avastra Asset home" className="site-header-logo flex shrink-0 items-center">
          <img src="/logo.webp" alt="Avastra Asset Pvt Ltd" width="128" height="86" className="h-[44px] w-[76px] object-contain lg:h-[54px] lg:w-[94px]" />
          <span className="mx-4 hidden h-9 w-px bg-emerald/25 lg:block" />
        </a>

        <nav aria-label="Main navigation" className="absolute left-[46%] hidden -translate-x-1/2 items-center gap-7 xl:gap-9 lg:flex">
          {links.map(([label, target]) => (
            <a key={target} href={target} className={`nav-link site-nav-link ${label === "Home" ? "nav-link-active" : ""}`}>
              {label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="button-gold site-header-cta hidden h-[48px] min-h-0 rounded-full px-7 text-[0.64rem] lg:inline-flex">
          Enquire now <ArrowUpRight size={14} strokeWidth={1.8} />
        </a>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-emerald/15 text-emerald lg:hidden"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <Motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            aria-hidden={!isOpen}
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
            className="grid gap-1 border-t border-emerald/10 bg-ivory px-5 py-4 lg:hidden"
          >
            {links.map(([label, target]) => (
              <a key={target} href={target} onClick={closeMenu} className="px-3 py-3 text-sm font-semibold text-charcoal/80 hover:bg-emerald/5 hover:text-emerald">
                {label}
              </a>
            ))}
            <a href="#contact" onClick={closeMenu} className="button-gold mt-2 justify-center">
              Enquire now <ArrowUpRight size={14} />
            </a>
          </Motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
