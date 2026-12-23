import { ArrowDown, ArrowRight, Building2, Home, HardHat, Sofa } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const heroRef = useRef(null);
  const backgroundRef = useRef(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    const background = backgroundRef.current;
    if (!hero || !background || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power2.out" } });
      intro.fromTo(
        ".hero-word",
        { autoAlpha: 0, yPercent: 65 },
        { autoAlpha: 1, yPercent: 0, duration: 0.78, stagger: 0.11, clearProps: "transform,opacity,visibility" },
      );
      intro.fromTo(
        [".hero-eyebrow", ".hero-description", ".hero-actions"],
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.62, stagger: 0.12, clearProps: "transform,opacity,visibility" },
        "-=0.4",
      );
      intro.fromTo(background, { scale: 1.045 }, { scale: 1, duration: 1.6, ease: "power2.out" }, 0);

      gsap.to(background, {
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    }, hero);

    return () => context.revert();
  }, []);

  return (
    <section id="home" ref={heroRef} className="hero-section relative isolate flex min-h-[100svh] items-center overflow-hidden bg-emerald text-ivory">
      <img
        ref={backgroundRef}
        src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1280&q=75"
        srcSet={[
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=75 800w",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1280&q=75 1280w",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=75 1920w",
        ].join(", ")}
        sizes="100vw"
        alt="Warm modern architectural interior with natural materials"
        width="1920"
        height="1440"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,59,53,0.96)_0%,rgba(7,59,53,0.78)_48%,rgba(7,59,53,0.25)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(7,59,53,0.55)_0%,transparent_40%)]" />

      <div className="mx-auto grid w-full max-w-[1694px] gap-12 px-6 pb-44 pt-24 sm:px-10 md:pb-52 lg:px-[82px] lg:pt-28">
        <div className="max-w-[760px]">
          <p className="hero-eyebrow mb-7 inline-flex items-center gap-3 text-[0.64rem] font-bold uppercase tracking-[0.24em] text-gold sm:text-xs">
            <span className="h-px w-9 bg-gold" /> Avastra Asset Pvt Ltd <span className="text-ivory/60">·</span> Bengaluru
          </p>
          <h1 aria-label="Building spaces. Creating value." className="max-w-4xl text-[clamp(3.6rem,6.5vw,6.6rem)] leading-[0.82] tracking-[-0.07em]">
            <span aria-hidden="true" className="block font-semibold"><span className="hero-word inline-block">Building</span>{" "}<span className="hero-word inline-block">spaces</span><span className="text-gold">.</span></span>
            <br />
            <span aria-hidden="true" className="block font-semibold"><span className="hero-word inline-block">Creating</span>{" "}<em className="hero-word inline-block font-semibold text-gold not-italic">value.</em></span>
          </h1>
          <p className="hero-description mt-8 max-w-[570px] text-sm leading-7 text-ivory/88 sm:text-lg sm:leading-8">
            Considered property solutions for the spaces you live in,<br className="hidden sm:block" /> work from and grow with — right here in Bengaluru.
          </p>
          <div className="hero-actions mt-8 flex flex-wrap gap-4">
            <a href="#services" className="button-gold group h-[64px] min-h-0 rounded-full px-8">
              Explore our services <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a href="#projects" className="button-ghost h-[64px] min-h-0 rounded-full px-8">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/70 bg-emerald/30"><span className="ml-0.5 h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-gold" /></span>
              Watch video
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-6 hidden w-[min(820px,calc(100%-160px))] items-stretch rounded-[22px] border border-white/20 bg-emerald/60 px-3 shadow-[0_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-md md:flex lg:left-[82px]">
        {[
          [Home, "Subletting"],
          [Sofa, "Interior Design"],
          [HardHat, "Construction"],
          [Building2, "Property Sale"],
        ].map(([Icon, label], index) => (
          <a
            href={index === 0 ? "#properties" : "#services"}
            key={label}
            className={`flex flex-1 items-center justify-center gap-3 py-4 text-ivory/90 transition-colors hover:text-gold ${index < 3 ? "border-r border-white/15" : ""}`}
          >
            <Icon size={25} strokeWidth={1.5} className="shrink-0 text-gold" />
            <span className="whitespace-nowrap text-[0.78rem] font-semibold">{label}</span>
          </a>
        ))}
      </div>

      <a href="#about" className="absolute bottom-10 right-10 hidden items-center gap-4 text-xs font-semibold text-ivory/90 lg:flex">
        Scroll Down
        <span className="flex h-14 w-11 items-center justify-center rounded-full border border-ivory/45"><ArrowDown size={19} /></span>
      </a>
    </section>
  );
}
