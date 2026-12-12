import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioSection({ id, number, label, title, children }) {
  const heading = useRef(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(heading.current, {
        scrollTrigger: { trigger: heading.current, start: "top 95%", once: true },
        y: 14,
        opacity: 0,
        duration: 0.55,
        ease: "power2.out",
      });
    });
    return () => media.revert();
  }, []);

  return (
    <section id={id} className={`portfolio-section ${id}-section`} aria-labelledby={id + "-title"}>
      <header ref={heading}>
        <p className={`section-title ${id}-title`}><span aria-hidden="true">{number} /</span> {label}</p>
        <h2 className={`section-subheader ${id}-subheader`} id={id + "-title"}>{title}</h2>
      </header>
      {children}
    </section>
  );
}
