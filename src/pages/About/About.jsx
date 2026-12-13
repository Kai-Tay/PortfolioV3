import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import SocialIcon from "../../components/SocialIcon";
import PortfolioSection from "../../components/PortfolioSection";
import "./About.css";

gsap.registerPlugin(SplitText);

const skills = [
  ["Languages", "Java, Python, TypeScript, JavaScript"],
  ["Development", "SpringBoot, Angular, React, Vue, Flask"],
  ["Infrastructure", "AWS, Docker, GitHub Actions, RabbitMQ, Redis"],
  ["AI", "LangGraph, LangChain, PGVector"],
];

export default function About() {
  const bio = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const paragraphs = bio.current.querySelectorAll("p");
      const text = SplitText.create(paragraphs, {
        type: "chars",
        tag: "span",
        smartWrap: false,
      });

      let cursor;
      gsap.from(text.chars, {
        scrollTrigger: { trigger: paragraphs[0], start: "top 90%", once: true },
        opacity: 0,
        duration: 0.01,
        stagger: {
          each: 0.02,
          onStart() {
            cursor?.classList.remove("typing-cursor");
            cursor = this.targets()[0];
            cursor.classList.add("typing-cursor");
          },
        },
        onComplete: () => text.revert(),
      });
    });
    return () => media.revert();
  }, []);

  return (
    <PortfolioSection id="about" number="01" label="About me" title="Who I am, minus the existential crisis.">
      <div className="about-content">
        <div className="about-bio" ref={bio}>
          <h3>Hey, I’m Kai Sheng.</h3>
          <p>
            I build <em>full‑stack applications</em> and explore <em>AI</em> and{" "}
            <em>cloud infrastructure</em>.
          </p>
          <p>
            Outside of code, you’ll find me chasing mountains with a camera.
          </p>
          <div className="portfolio-links">
            <a className="pill-link" href="https://github.com/Kai-Tay" target="_blank" rel="noopener noreferrer"><SocialIcon label="GitHub" />GitHub</a>
            <Link className="pill-link" to="/photography"><SocialIcon label="Photography" />Photography</Link>
          </div>
        </div>
        <dl className="about-skills">
          {skills.map(([category, tools]) => (
            <div key={category}>
              <dt>{category}</dt>
              <dd className="tech-stack">{tools}</dd>
            </div>
          ))}
        </dl>
      </div>
    </PortfolioSection>
  );
}
