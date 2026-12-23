import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleDollarSign,
  Headset,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  UserRound,
  Wrench,
} from "lucide-react";
import { AnimatePresence, m as Motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal.jsx";

const phone = "+91 82968 63331";
const whatsappUrl = "https://wa.me/918296863331";
const generalWhatsAppMessage = "Hello Avastra Asset, I would like to discuss a property requirement. Please share the next steps.";
const generalWhatsAppUrl = `${whatsappUrl}?text=${encodeURIComponent(generalWhatsAppMessage)}`;
const serviceOptions = [
  "Subletting",
  "Interior design",
  "Construction",
  "Property sale",
  "Other property enquiry",
];

function formatMobile(value) {
  const number = String(value || "").trim();
  if (number.startsWith("+")) return number;
  if (number.startsWith("91")) return `+${number}`;
  return `+91 ${number}`;
}

function ContactField({ id, label, icon: Icon, required = false, delay = 0, className = "", children }) {
  return (
    <div
      className={`contact-field ${className}`}
      style={{ "--contact-field-delay": `${delay}ms` }}
    >
      <Icon className="mt-1 shrink-0 text-emerald/80" size={18} strokeWidth={1.7} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="form-label">
          {label}{required && <span> *</span>}
        </label>
        {children}
      </div>
    </div>
  );
}

export default function ContactSection() {
  const [chatUrl, setChatUrl] = useState("");
  const [messageReady, setMessageReady] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [serviceOpen, setServiceOpen] = useState(false);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [serviceError, setServiceError] = useState("");
  const serviceWrapperRef = useRef(null);
  const serviceTriggerRef = useRef(null);
  const serviceOptionRefs = useRef([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (serviceOpen) {
      serviceOptionRefs.current[activeServiceIndex]?.focus();
    }
  }, [activeServiceIndex, serviceOpen]);

  useEffect(() => {
    function closeOnOutsideClick(event) {
      if (serviceWrapperRef.current && !serviceWrapperRef.current.contains(event.target)) {
        setServiceOpen(false);
      }
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  function showServiceOptions(index = 0) {
    setActiveServiceIndex(index);
    setServiceOpen(true);
    setServiceError("");
  }

  function moveServiceFocus(index) {
    const lastIndex = serviceOptions.length - 1;
    const nextIndex = index < 0 ? lastIndex : index > lastIndex ? 0 : index;
    setActiveServiceIndex(nextIndex);
  }

  function selectService(option) {
    setSelectedService(option);
    setServiceError("");
    setServiceOpen(false);
    serviceTriggerRef.current?.focus();
  }

  function handleServiceTriggerKeyDown(event) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const selectedIndex = serviceOptions.indexOf(selectedService);
      showServiceOptions(selectedIndex >= 0 ? selectedIndex : 0);
    }
  }

  function handleServiceOptionKeyDown(event, index) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveServiceFocus(index + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      moveServiceFocus(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      moveServiceFocus(0);
    } else if (event.key === "End") {
      event.preventDefault();
      moveServiceFocus(serviceOptions.length - 1);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setServiceOpen(false);
      serviceTriggerRef.current?.focus();
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!selectedService) {
      setServiceError("Please choose a service to continue.");
      showServiceOptions(0);
      serviceTriggerRef.current?.focus();
      return;
    }

    const formData = new FormData(event.currentTarget);
    const message = [
      "Hello Avastra Asset, I would like to make an enquiry.",
      `Name: ${formData.get("name")}`,
      `Mobile: ${formatMobile(formData.get("mobile"))}`,
      `Email: ${formData.get("email") || "Not provided"}`,
      `Service: ${selectedService}`,
      `Location: ${formData.get("location")}`,
      `Budget: ${formData.get("budget") || "Not provided"}`,
      `Message: ${formData.get("message") || "Not provided"}`,
    ].join("\n");
    const target = `${whatsappUrl}?text=${encodeURIComponent(message)}`;
    setChatUrl(target);
    setMessageReady(true);

    const chatWindow = window.open(target, "_blank");
    if (chatWindow) chatWindow.opener = null;
  }

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-ivory pt-28 sm:pt-32 lg:pt-36">
      <img
        src="/projects-bg.webp"
        alt=""
        aria-hidden="true"
        width="678"
        height="380"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-45"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(246,243,236,0.84)_0%,rgba(246,243,236,0.78)_48%,rgba(246,243,236,0.7)_100%)]" />

      <div className="section-container relative grid items-center gap-12 pb-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <Reveal>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-9 bg-gold" />
            <p className="eyebrow text-[#a97d2f]">Contact us</p>
            <span className="h-px w-9 bg-gold" />
          </div>
          <h2 className="max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-0.06em] text-emerald sm:text-5xl lg:text-[3.55rem]">
            Let’s talk about your <span className="font-semibold italic text-[#bd8d35]">next space.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-charcoal/75 sm:text-base">
            A new space starts with a thoughtful conversation. Tell us what you’re planning, and our Bengaluru team will help you find a clear next step.
          </p>

          <div className="mt-8 grid max-w-[440px] gap-2.5">
            <a href="tel:+918296863331" className="group flex items-center gap-4 rounded-full border border-gold/25 bg-white/75 px-3 py-2.5 shadow-[0_8px_24px_rgba(32,40,39,0.06)] transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-[0_12px_28px_rgba(7,59,53,0.1)]">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald text-gold shadow-[0_5px_14px_rgba(7,59,53,0.18)] transition-transform duration-300 group-hover:scale-105">
                <Phone size={18} strokeWidth={1.6} />
              </span>
              <span>
                <span className="block text-[0.59rem] font-semibold uppercase tracking-[0.15em] text-charcoal/55">Call our team</span>
                <span className="mt-1 block text-sm font-semibold text-emerald">{phone}</span>
              </span>
              <span className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/50 text-emerald transition-all duration-300 group-hover:bg-gold group-hover:text-emerald"><ArrowUpRight size={15} /></span>
            </a>
            <div className="flex items-center gap-4 rounded-full border border-gold/25 bg-white/75 px-3 py-2.5 shadow-[0_8px_24px_rgba(32,40,39,0.06)]">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald text-gold shadow-[0_5px_14px_rgba(7,59,53,0.18)]">
                <MapPin size={18} strokeWidth={1.6} />
              </span>
              <span>
                <span className="block text-[0.59rem] font-semibold uppercase tracking-[0.15em] text-charcoal/55">Visit or enquire</span>
                <span className="mt-1 block text-sm font-semibold text-emerald">Bengaluru, Karnataka, India</span>
              </span>
            </div>
            <a href={generalWhatsAppUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-full border border-gold/25 bg-white/75 px-3 py-2.5 shadow-[0_8px_24px_rgba(32,40,39,0.06)] transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-[0_12px_28px_rgba(7,59,53,0.1)]">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald text-gold shadow-[0_5px_14px_rgba(7,59,53,0.18)] transition-transform duration-300 group-hover:scale-105">
                <MessageSquareText size={18} strokeWidth={1.6} />
              </span>
              <span>
                <span className="block text-[0.59rem] font-semibold uppercase tracking-[0.15em] text-charcoal/55">WhatsApp</span>
                <span className="mt-1 block text-sm font-semibold text-emerald">Start a conversation</span>
              </span>
              <span className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/50 text-emerald transition-all duration-300 group-hover:bg-gold group-hover:text-emerald"><ArrowUpRight size={15} /></span>
            </a>
          </div>
          <div className="mt-6 flex items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-jade">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald text-gold"><Check size={15} /></span>
            A clear, considered next step
          </div>
        </Reveal>

        <Reveal delay={90}>
          <form onSubmit={handleSubmit} className="relative rounded-[24px] border border-gold/30 bg-[#fffefa]/95 p-6 shadow-[0_24px_70px_rgba(7,59,53,0.14)] backdrop-blur-md sm:p-8 lg:p-10">
            <span aria-hidden="true" className="absolute right-0 top-0 h-20 w-20 rounded-tr-[24px] border-r border-t border-gold/50" />
            <div className="mb-7 flex items-center justify-between gap-4 border-b border-emerald/10 pb-6">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald text-gold">
                  <Headset size={23} strokeWidth={1.6} />
                </span>
                <div>
                  <p className="flex items-center gap-3 text-[0.6rem] font-semibold uppercase tracking-[0.17em] text-[#a97d2f]">Your enquiry <span className="h-px w-10 bg-gold" /></p>
                  <h3 className="mt-1 text-xl font-semibold tracking-[-0.045em] text-emerald sm:text-2xl">How can we help?</h3>
                </div>
              </div>
              <span className="hidden text-[0.61rem] text-charcoal/55 sm:block"><span className="text-jade">*</span> Required</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <ContactField id="contact-name" label="What’s your full name?" icon={UserRound} required delay={0}>
                <input className="contact-control" id="contact-name" name="name" autoComplete="name" placeholder="Enter your name" required />
              </ContactField>
              <ContactField id="contact-mobile" label="Which mobile number can we reach you on?" icon={Phone} required delay={55}>
                <div className="flex items-center gap-2">
                  <span className="border-r border-gold/30 pr-2 text-xs font-semibold text-charcoal/65">+91</span>
                  <input className="contact-control" id="contact-mobile" name="mobile" type="tel" autoComplete="tel-national" minLength={7} maxLength={15} placeholder="Enter mobile number" required />
                </div>
              </ContactField>
              <ContactField id="contact-email" label="What’s your email address?" icon={Mail} delay={110}>
                <input className="contact-control" id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
              </ContactField>
              <ContactField id="contact-service" label="Which service do you need?" icon={Wrench} required delay={165}>
                <div className="relative" ref={serviceWrapperRef}>
                  <input type="hidden" name="service" value={selectedService} />
                  <button
                    ref={serviceTriggerRef}
                    id="contact-service"
                    type="button"
                    role="combobox"
                    aria-label="Service required"
                    aria-haspopup="listbox"
                    aria-expanded={serviceOpen}
                    aria-controls="contact-service-options"
                    aria-invalid={Boolean(serviceError)}
                    aria-describedby={serviceError ? "contact-service-error" : undefined}
                    onClick={() => serviceOpen ? setServiceOpen(false) : showServiceOptions(serviceOptions.indexOf(selectedService) >= 0 ? serviceOptions.indexOf(selectedService) : 0)}
                    onKeyDown={handleServiceTriggerKeyDown}
                    className={`contact-control flex items-center justify-between gap-2 text-left ${selectedService ? "text-charcoal" : "text-charcoal/45"} ${serviceError ? "text-red-800" : ""}`}
                  >
                    <span className="truncate">{selectedService || "Select a service"}</span>
                    <ChevronDown size={16} className={`shrink-0 text-emerald transition-transform duration-200 ${serviceOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {serviceOpen && (
                      <Motion.div
                        id="contact-service-options"
                        role="listbox"
                        aria-label="Service options"
                        initial={reduceMotion ? false : { opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
                        transition={{ duration: reduceMotion ? 0 : 0.16, ease: "easeOut" }}
                        className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 overflow-hidden rounded-[12px] border border-gold/35 bg-[#fffefa] p-1.5 shadow-[0_18px_40px_rgba(7,59,53,0.18)]"
                      >
                      {serviceOptions.map((option, index) => (
                        <button
                          key={option}
                          ref={(element) => { serviceOptionRefs.current[index] = element; }}
                          type="button"
                          role="option"
                          aria-selected={selectedService === option}
                          onClick={() => selectService(option)}
                          onKeyDown={(event) => handleServiceOptionKeyDown(event, index)}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-jade ${selectedService === option ? "bg-emerald/5 font-bold text-emerald" : "text-charcoal/80 hover:bg-emerald/5 hover:text-emerald"}`}
                        >
                          {option}
                          {selectedService === option && <Check size={14} className="text-gold" />}
                        </button>
                      ))}
                      </Motion.div>
                    )}
                  </AnimatePresence>
                  {serviceError && <p id="contact-service-error" className="mt-1 text-[0.65rem] font-semibold text-red-800">{serviceError}</p>}
                </div>
              </ContactField>
              <ContactField id="contact-location" label="Where is the property or project?" icon={MapPin} required delay={220}>
                <input className="contact-control" id="contact-location" name="location" placeholder="Enter location" required />
              </ContactField>
              <ContactField id="contact-budget" label="What budget range are you considering?" icon={CircleDollarSign} delay={275}>
                <div className="relative">
                  <select className="contact-control appearance-none pr-6" id="contact-budget" name="budget" defaultValue="">
                    <option value="" disabled>Select budget range</option>
                    <option>Under ₹25 lakh</option>
                    <option>₹25–50 lakh</option>
                    <option>₹50 lakh–₹1 crore</option>
                    <option>₹1–2 crore</option>
                    <option>Above ₹2 crore</option>
                    <option>Prefer to discuss</option>
                  </select>
                  <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-emerald" />
                </div>
              </ContactField>
              <ContactField id="contact-message" label="What would you like us to know?" icon={MessageSquareText} className="sm:col-span-2" delay={330}>
                <textarea className="contact-control min-h-[54px] resize-y" id="contact-message" name="message" placeholder="Tell us about your requirements..." />
              </ContactField>
            </div>

            <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-[0.63rem] leading-5 text-charcoal/70">
              <input className="mt-1 h-4 w-4 shrink-0 accent-emerald" type="checkbox" required />
              <span>I agree to share these details with Avastra Asset to continue this enquiry on WhatsApp. <span className="text-jade">*</span></span>
            </label>

            <button type="submit" className="group flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-emerald px-5 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-ivory transition-colors duration-200 hover:bg-jade">
              Continue on WhatsApp
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1.5" />
            </button>
            <p className="mt-2 text-center text-[0.58rem] leading-5 text-charcoal/50">
              Your details open as a draft in WhatsApp. Review and send to complete your enquiry.
            </p>

            {messageReady && (
              <div aria-live="polite" className="mt-4 flex items-start gap-3 rounded-[12px] border border-jade/25 bg-jade/5 p-4 text-xs leading-5 text-emerald">
                <Check size={17} className="mt-0.5 shrink-0 text-jade" />
                <p>
                  Your enquiry is ready in WhatsApp. Review the details and tap send to complete it.{" "}
                  <a href={chatUrl} target="_blank" rel="noreferrer" className="font-bold underline underline-offset-2">Open your prepared message</a>
                </p>
              </div>
            )}
          </form>
        </Reveal>
      </div>

      <div className="relative mt-12 overflow-hidden bg-emerald px-5 pb-7 pt-10 text-ivory sm:px-8 sm:pt-12">
        <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full text-gold sm:h-20">
          <path d="M0 34C180-3 330 4 520 39s345 55 525 30S1280 8 1440 5" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
        <div className="relative mx-auto grid max-w-[1000px] gap-5 pt-4 sm:grid-cols-3 sm:gap-3">
          <div className="flex items-center justify-center gap-3 text-center text-xs font-semibold"><Headset size={19} className="shrink-0 text-gold" />Clear communication</div>
          <div className="flex items-center justify-center gap-3 border-white/20 text-center text-xs font-semibold sm:border-x"><MapPin size={19} className="shrink-0 text-gold" />Bengaluru grounded</div>
          <div className="flex items-center justify-center gap-3 text-center text-xs font-semibold"><UserRound size={19} className="shrink-0 text-gold" />A personal approach</div>
        </div>
      </div>
    </section>
  );
}
