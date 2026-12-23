import { ArrowUp, ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import Reveal from "./Reveal.jsx";

const exploreLinks = [
  ["Home", "#home"],
  ["About Us", "#about"],
  ["Properties", "#properties"],
  ["Projects", "#projects"],
  ["Contact Us", "#contact"],
];

const serviceLinks = [
  ["Subletting", "#services"],
  ["Interior Design", "#services"],
  ["Construction", "#services"],
  ["Property Sale", "#services"],
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#052f2a] text-ivory">
      <section className="relative isolate overflow-hidden">
        <img
          src="/footer-cta-bg.webp"
          alt=""
          aria-hidden="true"
          width="678"
          height="380"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_58%]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(3,43,38,0.98)_0%,rgba(3,43,38,0.93)_42%,rgba(3,43,38,0.45)_76%,rgba(3,43,38,0.12)_100%)]" />
        <svg aria-hidden="true" viewBox="0 0 220 130" className="pointer-events-none absolute -left-3 -top-5 h-32 w-56 text-gold/55" fill="none">
          <path d="M-20 80C35 59 87 30 180-15M-25 112C38 91 103 58 208 3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <div className="mx-auto grid max-w-[1500px] items-center gap-8 px-5 py-12 sm:grid-cols-2 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <Reveal className="max-w-[740px]">
            <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.05em] text-ivory sm:text-4xl lg:text-5xl">
              Let’s build something<br className="hidden sm:block" /> worth <span className="font-semibold italic text-gold">coming home to.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-ivory/80 sm:text-base">
              Talk to our Bengaluru team about property, interiors, construction, or your next move.
            </p>
          </Reveal>
          <Reveal delay={90} className="flex justify-start sm:justify-end sm:pr-4 lg:pr-12">
            <a href="#contact" className="button-gold min-h-[58px] w-fit rounded-full px-7 sm:min-h-[62px]">
              Enquire now <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
      </section>

      <div className="relative isolate overflow-hidden bg-[#052f2a]">
        <img
          src="/footer-city-bg.webp"
          alt=""
          aria-hidden="true"
          width="680"
          height="380"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_65%]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,47,42,0.82)_0%,rgba(5,47,42,0.62)_52%,rgba(5,47,42,0.8)_100%)]" />
        <div className="mx-auto grid max-w-[1500px] gap-x-10 gap-y-12 px-5 py-14 sm:px-8 sm:py-16 md:grid-cols-2 xl:grid-cols-4 lg:gap-x-8 lg:px-12 lg:py-16">
          <Reveal className="relative z-10">
            <a href="#home" aria-label="Avastra Asset home" className="inline-flex bg-ivory p-2">
              <img src="/logo.webp" alt="Avastra Asset Pvt Ltd" width="128" height="86" className="h-[76px] w-[128px] object-contain" loading="lazy" />
            </a>
            <p className="mt-5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-gold">Avastra Asset · Bengaluru</p>
            <p className="mt-2 max-w-sm text-sm font-bold leading-6 text-ivory">Building Spaces. Creating Value.</p>
            <p className="mt-3 max-w-sm text-[0.76rem] leading-6 text-ivory/70">
              Connected property, interior design and construction solutions in Bengaluru — from finding the right space to designing, building and bringing it to life.
            </p>
          </Reveal>

          <Reveal delay={70} className="relative z-10">
            <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.17em] text-gold">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-6 grid gap-3.5">
              {exploreLinks.map(([label, target]) => (
                <a key={target + label} href={target} className="w-fit text-[0.78rem] text-ivory/70 transition-colors hover:translate-x-1 hover:text-gold">{label}</a>
              ))}
            </nav>
          </Reveal>

          <Reveal delay={140} className="relative z-10">
            <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.17em] text-gold">Our services</h2>
            <nav aria-label="Footer services" className="mt-6 grid gap-3.5">
              {serviceLinks.map(([label, target]) => (
                <a key={label} href={target} className="w-fit text-[0.78rem] text-ivory/70 transition-colors hover:translate-x-1 hover:text-gold">{label}</a>
              ))}
            </nav>
          </Reveal>

          <Reveal delay={210} className="relative z-10">
            <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.17em] text-gold">Connect with us</h2>
            <p className="mt-6 flex items-start gap-3 text-[0.76rem] leading-6 text-ivory/75">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold" /> Bengaluru, Karnataka, India
            </p>
            <a href="tel:+918296863331" className="mt-5 inline-flex items-center gap-3 text-sm font-semibold text-ivory transition-colors hover:text-gold">
              <Phone size={19} className="shrink-0 text-gold" /> +91 82968 63331
            </a>
            <a href={`https://wa.me/918296863331?text=${encodeURIComponent("Hello Avastra Asset, I would like to discuss a property requirement. Please share the next steps.")}`} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-12 items-center gap-3 rounded-full border border-gold/70 px-4 text-[0.72rem] font-semibold text-ivory transition-colors hover:bg-gold hover:text-emerald">
              <MessageCircle size={18} className="text-gold" /> Chat on WhatsApp <ArrowUpRight size={15} />
            </a>
          </Reveal>
        </div>

        <Reveal className="relative z-10">
          <div className="mx-auto flex max-w-[1500px] flex-col gap-3 px-5 py-5 text-[0.68rem] text-ivory/65 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
            <p>© {new Date().getFullYear()} Avastra Asset Pvt Ltd. All rights reserved.</p>
            <a href="#home" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-gold">
              Back to top <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/70 text-gold"><ArrowUp size={16} /></span>
            </a>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
