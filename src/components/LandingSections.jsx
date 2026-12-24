import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Compass,
  Gem,
  HardHat,
  Handshake,
  House,
  KeyRound,
  Layers3,
  MapPin,
  MessageSquareText,
  Ruler,
  ShieldCheck,
  Sofa,
  UsersRound,
} from "lucide-react";
import Reveal from "./Reveal.jsx";
import ScrollLine from "./ScrollLine.jsx";

const services = [
  {
    number: "01",
    icon: House,
    title: "Subletting",
    copy: "Thoughtful support for finding the right fit between a space and the people who will make it theirs.",
    image: "photo-1560448204-e02f11c3d0e2",
    alt: "Illustrative modern apartment interior",
  },
  {
    number: "02",
    icon: Sofa,
    title: "Interior design",
    copy: "Interiors shaped around how you live, work and want your space to feel.",
    image: "photo-1600210492486-724fe5c67fb0",
    alt: "Illustrative warm contemporary interior design",
  },
  {
    number: "03",
    icon: HardHat,
    title: "Construction",
    copy: "A considered approach to planning and bringing residential and commercial spaces to life.",
    image: "photo-1503387762-592deb58ef4e",
    alt: "Illustrative building construction site",
  },
  {
    number: "04",
    icon: Building2,
    title: "Property sale",
    copy: "Local guidance for people exploring a property sale in Bengaluru.",
    image: "photo-1600585154340-be6161a56a0c",
    alt: "Illustrative premium residential property exterior",
  },
];

const properties = [
  {
    number: "01",
    title: "Residential spaces",
    type: "For living",
    icon: House,
    image: "photo-1600607687920-4e2a09cf159d",
    alt: "Illustrative residential interior with natural materials",
    description: "Find a home that feels right for the way you live.",
  },
  {
    number: "02",
    title: "Commercial spaces",
    type: "For business",
    icon: Building2,
    image: "photo-1497366754035-f200968a6e72",
    alt: "Illustrative contemporary commercial workspace",
    description: "Explore spaces that can support your next business chapter.",
  },
  {
    number: "03",
    title: "Sale & subletting",
    type: "For property owner",
    icon: KeyRound,
    image: "photo-1600047509807-ba8f99d2cdde",
    alt: "Illustrative residential property exterior",
    description: "Talk with our team about listing, selling or subletting your property.",
  },
];

const projects = [
  {
    number: "01",
    image: "photo-1600210492486-724fe5c67fb0",
    alt: "Illustrative image of a considered contemporary living space",
    category: "Interior inspiration",
    title: "Light, texture & everyday living.",
    description: "A warm, layered approach to interiors made for everyday life.",
  },
  {
    number: "02",
    image: "photo-1600607687939-ce8a6c25118c",
    alt: "Illustrative image of a modern architectural home",
    category: "Architecture inspiration",
    title: "A quieter kind of statement.",
    description: "Clean lines, natural light and a connection to the outdoors.",
  },
  {
    number: "03",
    image: "photo-1600566753086-00f18fb6b3ea",
    alt: "Illustrative image of warm, minimal interior details",
    category: "Design inspiration",
    title: "Materials that make a space.",
    description: "Thoughtful materials bring warmth and character to a room.",
  },
];

const process = [
  { icon: Compass, title: "Listen", copy: "We begin by understanding your space, goals and priorities." },
  { icon: Layers3, title: "Plan", copy: "Together, we shape a considered direction and define what comes next." },
  { icon: Ruler, title: "Scope", copy: "We discuss the details, location, budget and timing for your requirements." },
  { icon: Handshake, title: "Coordinate", copy: "Our team stays in touch as your property or project enquiry progresses." },
  { icon: Check, title: "Follow through", copy: "We keep communication clear at each agreed step." },
];

const reasons = [
  {
    icon: House,
    title: "Connected expertise",
    copy: "Explore property, design and construction services through one local team.",
    image: "photo-1600607687939-ce8a6c25118c",
    alt: "Illustrative contemporary architecture",
  },
  {
    icon: MapPin,
    title: "Grounded in Bengaluru",
    copy: "A neighbourhood-first perspective, based in Bengaluru, Karnataka.",
    image: "photo-1600047509807-ba8f99d2cdde",
    alt: "Illustrative Bengaluru residential architecture",
  },
  {
    icon: UsersRound,
    title: "A personal approach",
    copy: "Your requirements and priorities shape the first conversation.",
    image: "photo-1600210492486-724fe5c67fb0",
    alt: "Illustrative welcoming interior",
  },
  {
    icon: MessageSquareText,
    title: "Clear communication",
    copy: "We keep the next step visible, from enquiry to follow-up.",
    image: "photo-1497366754035-f200968a6e72",
    alt: "Illustrative workspace for clear collaboration",
  },
];

function SectionHeading({ eyebrow, title, copy, light = false, className = "" }) {
  return (
    <div className={className}>
      <p className={`eyebrow ${light ? "text-gold" : ""}`}>{eyebrow}</p>
      <h2 className={`mt-4 max-w-3xl text-3xl font-semibold leading-[1.13] tracking-[-0.055em] sm:text-4xl lg:text-5xl ${light ? "text-ivory" : "text-emerald"}`}>
        {title}
      </h2>
      {copy && <p className={`mt-5 max-w-2xl text-sm leading-7 ${light ? "text-ivory/70" : "text-charcoal/65"}`}>{copy}</p>}
    </div>
  );
}

function imageUrl(id, width = 1000) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

function imageSrcSet(id, widths) {
  return widths.map((width) => `${imageUrl(id, width)} ${width}w`).join(", ");
}

export default function LandingSections() {
  return (
    <>
      <section id="about" className="section-space bg-ivory">
        <div className="section-container grid items-center gap-12 lg:grid-cols-[1fr_1.08fr] lg:gap-16">
          <Reveal className="relative pr-0 sm:pr-7">
            <div className="absolute -bottom-8 -left-7 -top-7 hidden w-[58%] rounded-t-[24px] rounded-bl-[24px] bg-emerald sm:block" />
            <div className="image-frame relative aspect-[1.12] overflow-hidden rounded-[22px] border border-white/80 bg-[#dfddd5] shadow-[0_24px_60px_rgba(7,59,53,0.12)]">
              <img
                src={imageUrl("photo-1600607687920-4e2a09cf159d", 1200)}
                srcSet={imageSrcSet("photo-1600607687920-4e2a09cf159d", [640, 960, 1200])}
                sizes="(min-width: 1024px) 48vw, 90vw"
                alt="Illustrative sunlit interior with natural textures"
                width="1200"
                height="1071"
                loading="lazy"
                decoding="async"
                className="image-cover"
              />
            </div>
            <div className="flip-flop-tag absolute -bottom-14 left-5 flex min-w-[270px] items-center gap-4 rounded-[12px] border border-emerald/5 bg-white px-5 py-4 shadow-[0_14px_36px_rgba(32,40,39,0.12)] sm:left-10">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf2ed] text-jade">
                <MapPin size={20} strokeWidth={1.8} />
              </span>
              <span>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald">Rooted in</p>
                <p className="mt-1 text-[0.58rem] font-bold uppercase tracking-[0.13em] text-charcoal/65">Bengaluru, Karnataka</p>
              </span>
            </div>
            <div className="flip-flop-tag absolute left-5 -top-7 flex items-center gap-2 rounded-full border border-white/70 bg-white/95 px-4 py-2.5 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-emerald shadow-sm">
              <Building2 size={14} strokeWidth={1.8} />
              Illustrative image
            </div>
          </Reveal>

          <Reveal className="relative isolate overflow-hidden rounded-[24px] lg:pl-2">
            <img
              src="/property-opportunities-bg.webp"
              alt=""
              aria-hidden="true"
              width="680"
              height="380"
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-30"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(246,243,236,0.9)_0%,rgba(246,243,236,0.84)_58%,rgba(246,243,236,0.76)_100%)]" />
            <div className="relative mb-6 flex items-center gap-4">
              <span className="h-[3px] w-16 bg-gold" />
              <p className="eyebrow">A considered approach to property</p>
            </div>
            <h2 className="relative max-w-[620px] text-4xl font-semibold leading-[1.04] tracking-[-0.055em] text-emerald sm:text-5xl lg:text-[3.75rem]">
              Spaces shape how we live,<br className="hidden xl:block" /> work and grow.
            </h2>
            <p className="relative mt-7 max-w-[650px] text-sm leading-7 text-charcoal/75">
              Avastra Asset brings four connected property services under one roof: <strong>subletting</strong>, <strong>interior design</strong>, <strong>construction</strong> and <strong>property sale</strong>. We work with homeowners, property owners, tenants and businesses across Bengaluru.
            </p>
            <p className="relative mt-4 max-w-[650px] text-sm leading-7 text-charcoal/75">
              Whether you are looking for a space or planning a project, we start with a conversation about what matters to you.
            </p>
            <div className="relative mt-8 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-4 border-r border-transparent sm:border-charcoal/10">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#eee5cf] text-emerald">
                  <House size={27} strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-jade">Our vision</p>
                  <p className="mt-2 max-w-[190px] text-xs leading-5 text-charcoal/70">To help people find greater possibility in the spaces around them.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#eee5cf] text-emerald">
                  <Gem size={27} strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-jade">Our mission</p>
                  <p className="mt-2 max-w-[190px] text-xs leading-5 text-charcoal/70">To bring clarity, care and connected thinking to every property conversation.</p>
                </div>
              </div>
            </div>
            <div className="relative mt-9 flex items-center gap-5">
              <a href="#services" className="inline-flex h-[54px] shrink-0 items-center gap-5 rounded-full bg-emerald px-7 text-[0.62rem] font-semibold uppercase tracking-[0.11em] text-ivory transition-colors hover:bg-jade">
                Discover what we do <ArrowRight size={15} />
              </a>
              <span className="hidden h-px flex-1 bg-emerald/10 sm:block" />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="services" className="relative isolate overflow-hidden bg-ivory">
        <img
          src="/services-bg.webp"
          alt=""
          aria-hidden="true"
          width="680"
          height="380"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(246,243,236,0.88)_0%,rgba(246,243,236,0.84)_55%,rgba(246,243,236,0.76)_100%)]" />
        <div className="section-container py-20 sm:py-24 lg:py-28">
          <Reveal className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between lg:mb-12">
            <div>
              <p className="eyebrow flex items-center gap-3"><span className="h-[2px] w-10 bg-gold" />Our services</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.06em] text-emerald sm:text-5xl lg:text-[3.5rem]">
                Four ways to move forward<span className="text-gold">.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-charcoal/65 sm:text-base">
                Connected property expertise, shaped around what you need next.
              </p>
            </div>
            <a href="#contact" className="text-link mb-1 shrink-0">
              Talk to our team
              <span className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold text-jade"><ArrowUpRight size={17} /></span>
            </a>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {services.map(({ number, icon: Icon, title, copy, image, alt }, index) => (
              <Reveal key={title} delay={index * 70} className="h-full">
                <a href="#contact" className="service-card group relative flex h-full min-h-[390px] flex-col overflow-hidden rounded-[22px] border border-white bg-ivory shadow-[0_14px_38px_rgba(32,40,39,0.11)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(7,59,53,0.16)]">
                  <div className="image-frame relative h-[190px] overflow-hidden bg-[#dedbd2]">
                    <img src={imageUrl(image, 900)} srcSet={imageSrcSet(image, [480, 768, 900])} sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" alt={alt} width="900" height="534" loading="lazy" decoding="async" data-parallax className="image-cover" />
                    <span className="absolute inset-0 bg-gradient-to-t from-emerald/20 to-transparent" />
                    <span className="absolute left-6 top-6 rounded-full border border-white/60 bg-ivory/90 px-3 py-1.5 text-[0.52rem] font-semibold uppercase tracking-[0.13em] text-emerald">
                      Illustrative image
                    </span>
                  </div>
                  <span className="absolute left-6 top-[158px] flex h-[64px] w-[64px] items-center justify-center rounded-full border-[4px] border-ivory bg-emerald text-ivory shadow-md transition duration-300 group-hover:scale-105 group-hover:bg-jade">
                    <Icon size={27} strokeWidth={1.6} />
                  </span>
                  <div className="relative flex flex-1 flex-col px-6 pb-6 pt-10">
                    <h3 className="text-xl font-bold tracking-[-0.045em] text-emerald">{title}</h3>
                    <p className="mt-3 text-xs leading-6 text-charcoal/65">{copy}</p>
                    <span className="mt-auto flex items-end justify-between pt-5">
                      <span className="inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-jade">
                        Explore <ArrowRight size={14} className="text-gold" />
                      </span>
                      <span aria-hidden="true" className="text-4xl font-semibold leading-none tracking-[-0.06em] text-gold/35">{number}</span>
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="properties" className="relative isolate overflow-hidden bg-ivory">
        <img
          src="/property-opportunities-bg.webp"
          alt=""
          aria-hidden="true"
          width="680"
          height="380"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(246,243,236,0.88)_0%,rgba(246,243,236,0.84)_55%,rgba(246,243,236,0.76)_100%)]" />
        <div className="section-container py-20 sm:py-24 lg:py-28">
          <Reveal className="mb-10 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow flex items-center gap-3"><span className="h-[2px] w-10 bg-gold" />Property opportunities</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.06em] text-emerald sm:text-5xl lg:text-[3.5rem]">
                A space for what comes next<span className="text-gold">.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-charcoal/65 sm:text-base">
                Explore the kinds of residential and commercial property conversations our Bengaluru team can help with.
              </p>
            </div>
            <a href="#contact" className="text-link mb-1 shrink-0">
              Talk to our team
              <span className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold text-jade"><ArrowUpRight size={17} /></span>
            </a>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {properties.map(({ number, title, type, icon: Icon, image, alt, description }, index) => (
              <Reveal key={title} delay={index * 80}>
                <article className="group relative flex h-full min-h-[390px] flex-col overflow-hidden rounded-[22px] border border-white bg-ivory shadow-[0_14px_38px_rgba(32,40,39,0.11)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(7,59,53,0.16)]">
                  <div className="image-frame relative h-[190px] overflow-hidden bg-[#ddd9cf]">
                    <img src={imageUrl(image, 1000)} srcSet={imageSrcSet(image, [480, 768, 1000])} sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" alt={alt} width="1000" height="600" loading="lazy" decoding="async" data-parallax className="image-cover" />
                    <span className="absolute inset-0 bg-gradient-to-t from-emerald/20 to-transparent" />
                    <span className="absolute left-6 top-6 rounded-full border border-white/60 bg-ivory/90 px-3 py-1.5 text-[0.52rem] font-semibold uppercase tracking-[0.13em] text-emerald">Illustrative image</span>
                  </div>
                  <span className="absolute left-6 top-[158px] flex h-[64px] w-[64px] items-center justify-center rounded-full border-[4px] border-ivory bg-emerald text-ivory shadow-md transition-colors group-hover:bg-jade">
                    <Icon size={27} strokeWidth={1.6} />
                  </span>
                  <div className="relative flex flex-1 flex-col px-6 pb-6 pt-10 sm:px-7">
                    <p className="text-[0.58rem] font-semibold tracking-[0.16em] text-jade">{type}</p>
                    <h3 className="mt-2 text-xl font-[900] tracking-[-0.045em] text-emerald">{title}</h3>
                    <p className="mt-3 text-xs leading-6 text-charcoal/65">{description}</p>
                    <div className="mt-auto flex items-end justify-between pt-5">
                      <a href="#contact" className="inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-jade transition-colors hover:text-emerald">
                        Explore <ArrowRight size={14} className="text-gold" />
                      </a>
                      <span aria-hidden="true" className="text-4xl font-semibold leading-none tracking-[-0.06em] text-gold/35">{number}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-[0.62rem] leading-5 text-charcoal/50">Images are illustrative. No live listings or availability are represented here.</p>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-emerald text-ivory">
        <img
          src={imageUrl("photo-1600047509807-ba8f99d2cdde", 1000)}
          srcSet={imageSrcSet("photo-1600047509807-ba8f99d2cdde", [480, 800, 1000])}
          sizes="50vw"
          alt=""
          aria-hidden="true"
          width="1000"
          height="600"
          loading="lazy"
          decoding="async"
          className="absolute bottom-0 left-0 -z-20 h-[42%] w-[48%] object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#073B35_0%,rgba(7,59,53,0.94)_55%,rgba(7,59,53,0.48)_100%)]" />
        <div className="absolute -right-40 -top-36 -z-10 h-[520px] w-[520px] rounded-full border border-white/[0.06]" />
        <div className="absolute -right-20 -top-16 -z-10 h-[300px] w-[300px] rounded-full border border-white/[0.06]" />
        <div className="section-container relative grid gap-12 pb-28 pt-20 sm:pb-32 sm:pt-24 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14 lg:pb-36 lg:pt-28">
          <Reveal className="relative z-10">
            <p className="eyebrow flex items-center gap-3 text-gold">Why Avastra <span className="h-px w-20 bg-gold/60" /></p>
            <h2 className="mt-5 max-w-[500px] text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-ivory sm:text-5xl lg:text-[3.55rem]">
              One conversation.<br />A clearer way <em className="font-semibold text-gold">forward.</em>
            </h2>
            <p className="mt-6 max-w-[390px] text-sm leading-7 text-ivory/75">
              Property decisions deserve clarity and care. We bring connected services and a local point of contact to your next step.
            </p>
            <a href="#contact" className="button-gold mt-8 h-[54px] min-h-0 rounded-full px-7">
              Let’s talk <ArrowRight size={15} />
            </a>
          </Reveal>
          <div className="relative z-10 grid gap-4 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, copy, image, alt }, index) => (
              <Reveal key={title} delay={index * 70}>
                <article className="group relative min-h-[220px] overflow-hidden rounded-[18px] border border-gold/45 bg-emerald shadow-[0_14px_36px_rgba(0,0,0,0.16)]">
                  <img src={imageUrl(image, 800)} srcSet={imageSrcSet(image, [480, 800])} sizes="(min-width: 640px) 50vw, 100vw" alt={alt} width="800" height="480" loading="lazy" decoding="async" className="image-cover absolute inset-0 opacity-65 transition duration-500 group-hover:scale-105 group-hover:opacity-80" />
                  <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(7,59,53,0.96)_0%,rgba(7,59,53,0.83)_52%,rgba(7,59,53,0.35)_100%)]" />
                  <div className="relative flex min-h-[220px] flex-col p-5 sm:p-6">
                    <div className="flex items-center gap-4">
                      <span className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full border border-gold/85 text-gold">
                        <Icon size={27} strokeWidth={1.5} />
                      </span>
                      <span className="flex items-center gap-3 text-sm font-semibold text-gold">
                        0{index + 1}<span className="h-px w-12 bg-gold/60" />
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold tracking-[-0.025em] text-ivory sm:text-lg">{title}</h3>
                    <p className="mt-2 max-w-[290px] text-xs leading-5 text-ivory/80">{copy}</p>
                    <a href="#contact" aria-label={`Learn more: ${title}`} className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-gold/80 text-gold transition-colors hover:bg-gold hover:text-emerald">
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <svg aria-hidden="true" viewBox="0 0 1440 100" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-16 w-full fill-ivory sm:h-20">
          <path d="M0 100C360 100 650 70 900 40C1120 14 1280 8 1440 0V100H0Z" />
        </svg>
      </section>

      <section id="projects" className="relative isolate overflow-hidden bg-ivory">
        <img
          src="/projects-bg.webp"
          alt=""
          aria-hidden="true"
          width="678"
          height="380"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(246,243,236,0.88)_0%,rgba(246,243,236,0.84)_55%,rgba(246,243,236,0.76)_100%)]" />
        <div className="section-container py-20 sm:py-24 lg:py-28">
          <Reveal className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between lg:mb-12">
            <div>
              <p className="eyebrow flex items-center gap-3"><span className="h-[2px] w-10 bg-gold" />Our projects</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.06em] text-emerald sm:text-5xl lg:text-[3.5rem]">
                Ideas, materials and spaces<span className="text-gold">.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-charcoal/65 sm:text-base">
                A glimpse of the architectural and interior directions that inspire our approach.
              </p>
            </div>
            <a href="#contact" className="text-link mb-1 shrink-0">
              Discuss a project
              <span className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold text-jade"><ArrowUpRight size={17} /></span>
            </a>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map(({ number, image, alt, category, title, description }, index) => (
              <Reveal key={category} delay={index * 80}>
                <article className="group relative flex h-full min-h-[390px] flex-col overflow-hidden rounded-[22px] border border-white bg-ivory shadow-[0_14px_38px_rgba(32,40,39,0.11)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(7,59,53,0.16)]">
                  <div className="image-frame relative h-[210px] overflow-hidden bg-[#dedbd2]">
                    <img src={imageUrl(image, 1000)} srcSet={imageSrcSet(image, [480, 768, 1000])} sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" alt={alt} width="1000" height="600" loading="lazy" decoding="async" data-parallax className="image-cover" />
                    <span className="absolute inset-0 bg-gradient-to-t from-emerald/30 to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full border border-white/60 bg-ivory/90 px-3 py-1.5 text-[0.52rem] font-semibold uppercase tracking-[0.13em] text-emerald">Illustrative concept</span>
                  </div>
                  <div className="relative flex flex-1 flex-col p-6 sm:p-7">
                    <p className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-jade">{category}</p>
                    <h3 className="mt-2 text-xl font-bold tracking-[-0.045em] text-emerald">{title}</h3>
                    <p className="mt-3 text-xs leading-6 text-charcoal/65">{description}</p>
                    <div className="mt-auto flex items-center justify-between pt-5">
                      <a href="#contact" className="inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-jade transition-colors hover:text-emerald">
                        Discuss your project <ArrowRight size={14} className="text-gold" />
                      </a>
                      <span aria-hidden="true" className="text-4xl font-semibold leading-none tracking-[-0.06em] text-gold/35">{number}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-[0.62rem] leading-5 text-charcoal/50">These images are architectural inspiration, not representations of completed Avastra Asset projects.</p>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ivory">
        <img
          src={imageUrl("photo-1600047509807-ba8f99d2cdde", 1000)}
          srcSet={imageSrcSet("photo-1600047509807-ba8f99d2cdde", [480, 800, 1000])}
          sizes="50vw"
          alt=""
          aria-hidden="true"
          width="1000"
          height="600"
          loading="lazy"
          decoding="async"
          className="absolute bottom-0 left-0 -z-20 h-[42%] w-1/2 object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(246,243,236,0.98)_0%,rgba(246,243,236,0.94)_58%,rgba(246,243,236,0.48)_100%)]" />
        <div aria-hidden="true" className="absolute -right-36 -top-52 -z-10 h-[520px] w-[520px] rounded-full border border-gold/15 sm:h-[660px] sm:w-[660px]" />
        <div aria-hidden="true" className="absolute -right-16 -top-36 -z-10 h-[390px] w-[390px] rounded-full border border-gold/10 sm:h-[510px] sm:w-[510px]" />
        <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 py-20 sm:px-8 sm:py-24 xl:grid-cols-[0.58fr_1.42fr] xl:items-center xl:gap-14 xl:px-12 xl:py-28">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-jade">The Avastra process <span className="h-px w-14 bg-gold" /></p>
            <h2 className="mt-5 max-w-[440px] text-4xl font-semibold leading-[1.03] tracking-[-0.06em] text-emerald sm:text-5xl xl:text-[3.55rem]">
              A process built around your priorities<span className="text-gold">.</span>
            </h2>
            <p className="mt-6 max-w-[390px] text-sm leading-7 text-charcoal/70 sm:text-base">
              Good work begins with a thoughtful conversation and clear next steps.
            </p>
            <a href="#contact" className="button-dark mt-8 h-[54px] min-h-0 rounded-full px-7">
              Let’s get started <ArrowRight size={15} />
            </a>
          </Reveal>

          <div className="relative grid gap-4 sm:grid-cols-2 xl:grid-cols-5 xl:gap-3 xl:pt-10">
            <ScrollLine className="absolute left-[9%] right-[9%] top-[26px] hidden h-px bg-gold xl:block" />
            {process.map(({ icon: Icon, title, copy }, index) => (
              <Reveal key={title} delay={index * 60}>
                <article className="relative flex h-full min-h-[270px] flex-col items-center rounded-[18px] border border-gold/20 bg-white/90 px-5 pb-5 pt-5 text-center shadow-[0_12px_30px_rgba(32,40,39,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(7,59,53,0.12)] xl:min-h-[300px] xl:pt-8">
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-ivory text-jade xl:absolute xl:left-1/2 xl:top-[-40px] xl:mb-0 xl:h-[52px] xl:w-[52px] xl:-translate-x-1/2">
                    <span className="text-lg font-bold text-gold">0{index + 1}</span>
                  </span>
                  <span className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#f1e7d2] text-emerald">
                    <Icon size={28} strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-4 text-base font-bold tracking-[-0.035em] text-emerald">{title}</h3>
                  <p className="mt-3 text-xs leading-5 text-charcoal/65">{copy}</p>
                  <a href="#contact" aria-label={`Continue with step ${index + 1}: ${title}`} className="mt-auto flex h-8 w-8 items-center justify-center rounded-full bg-gold text-emerald transition-colors hover:bg-emerald hover:text-gold">
                    <ArrowRight size={15} />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <img
          src="/projects-bg.webp"
          alt=""
          aria-hidden="true"
          width="678"
          height="380"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute bottom-0 left-1/2 -z-20 h-[42%] w-1/2 object-cover object-center opacity-30"
        />
        <svg aria-hidden="true" viewBox="0 0 600 90" preserveAspectRatio="none" className="pointer-events-none absolute bottom-0 right-0 h-16 w-[46%] fill-emerald">
          <path d="M0 90c142 0 254-15 352-40C439 28 515 11 600 0v90H0Z" />
        </svg>
      </section>

      <section className="relative isolate overflow-hidden bg-ivory">
        <img
          src="/client-stories-bg.webp"
          alt=""
          aria-hidden="true"
          width="680"
          height="380"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(246,243,236,0.86)_0%,rgba(246,243,236,0.8)_55%,rgba(246,243,236,0.72)_100%)]" />
        <div className="section-container relative py-20 sm:py-24 lg:py-28">
          <Reveal className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-14">
            <div>
              <p className="eyebrow flex items-center gap-3"><span className="h-[2px] w-10 bg-gold" />Client stories</p>
              <h2 className="mt-6 max-w-[570px] text-4xl font-semibold leading-[1.04] tracking-[-0.06em] text-emerald sm:text-5xl lg:text-[3.55rem]">
                Trust is built one conversation at a <span className="font-semibold italic text-[#bd8d35]">time.</span>
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-charcoal/75 sm:text-base">
                We believe in listening carefully and keeping every next step clear.
              </p>
              <a href="#contact" className="mt-7 inline-flex h-[50px] items-center gap-4 rounded-full bg-emerald px-6 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-jade">
                Let’s connect <ArrowRight size={15} />
              </a>
            </div>

            <div className="relative rounded-[24px] border border-white/90 bg-white/80 p-6 shadow-[0_20px_55px_rgba(32,40,39,0.13)] backdrop-blur-sm sm:p-9 lg:p-10">
              <span aria-hidden="true" className="pointer-events-none absolute right-6 top-1 text-[7rem] font-bold leading-none text-gold/20 sm:right-9 sm:text-[9rem]">”</span>
              <div className="relative flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald text-ivory shadow-[0_8px_20px_rgba(7,59,53,0.16)]">
                  <ShieldCheck size={27} strokeWidth={1.6} />
                </span>
                <h3 className="text-xl font-bold tracking-[-0.04em] text-emerald sm:text-2xl">Client feedback</h3>
              </div>
              <p className="relative mt-6 max-w-2xl text-sm leading-7 text-charcoal/75 sm:text-base sm:leading-8">
                Approved client testimonials will be shared here. We don’t publish invented reviews or attribute unapproved quotes.
              </p>
              <span className="mt-6 block h-px w-32 bg-gold" />
              <div className="mt-6 flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-[#eee8dc] text-jade">
                  <UsersRound size={23} strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-sm font-bold text-emerald">Shared with permission</p>
                  <p className="mt-1 text-xs text-charcoal/60">Verified client stories, when available</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-emerald px-5 pb-12 pt-16 text-ivory sm:px-8 sm:pb-14 sm:pt-20 lg:px-12 lg:pb-16 lg:pt-24">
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
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(3,43,38,0.94)_0%,rgba(3,43,38,0.84)_48%,rgba(3,43,38,0.58)_100%)]" />
        <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 h-14 w-full text-gold sm:h-20">
          <path d="M0 22C200-12 340 9 520 45s330 54 520 29S1290 20 1440 8" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
        <div className="relative mx-auto flex max-w-[1200px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[0.61rem] font-semibold uppercase tracking-[0.18em] text-gold">Start a conversation</p>
            <h2 className="mt-3 max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.05em] sm:text-3xl lg:text-4xl">Tell us what you have <span className="font-semibold italic text-gold">in mind.</span></h2>
          </div>
          <a href="#contact" className="button-gold relative z-10 rounded-full">
            Make an enquiry <ArrowRight size={15} />
          </a>
        </div>
      </section>
    </>
  );
}
