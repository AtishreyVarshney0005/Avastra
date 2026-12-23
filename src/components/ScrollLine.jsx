import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollLine({ className = "" }) {
  const lineRef = useRef(null);

  useLayoutEffect(() => {
    const line = lineRef.current;
    if (!line || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const media = gsap.matchMedia();
    media.add("(min-width: 1280px)", () => {
      gsap.fromTo(
        line,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: line, start: "top 88%", once: true },
        },
      );
    });

    return () => media.revert();
  }, []);

  return <span ref={lineRef} aria-hidden="true" className={className} />;
}
