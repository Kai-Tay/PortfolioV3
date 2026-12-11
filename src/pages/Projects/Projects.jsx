import "./Projects.css";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "../../data/projects";

gsap.registerPlugin(ScrollTrigger);

function renderProjectMedia(media, projectTitle) {
  if (!media?.src) {
    return (
      <div className="project-media-placeholder" aria-label={`${projectTitle} preview coming soon`}>
        <span>Preview coming soon</span>
      </div>
    );
  }

  if (media.type === "video") {
    return (
      <div className="project-media-frame">
        <video
          className="project-media"
          src={media.src}
          poster={media.poster}
          controls
          playsInline
        />
      </div>
    );
  }

  if (media.type === "image" || media.type === "gif") {
    return (
      <div className="project-media-frame">
        <img
          className="project-media"
          src={media.src}
          alt={media.alt || `${projectTitle} preview`}
        />
      </div>
    );
  }

  return (
    <div className="project-media-placeholder" aria-label={`${projectTitle} preview coming soon`}>
      <span>Preview coming soon</span>
    </div>
  );
}

function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [scrollEdges, setScrollEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const track = trackRef.current;

    const updateScrollEdges = () => {
      const start = track.scrollLeft <= 1;
      const end = track.scrollWidth - track.clientWidth - track.scrollLeft <= 1;

      setScrollEdges((current) =>
        current.start === start && current.end === end ? current : { start, end },
      );
    };

    const observer = new ResizeObserver(updateScrollEdges);
    observer.observe(track);
    track.addEventListener("scroll", updateScrollEdges, { passive: true });
    updateScrollEdges();

    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", updateScrollEdges);
    };
  }, []);

  const scrollProjects = (direction) => {
    const track = trackRef.current;
    const firstCard = track.firstElementChild;
    if (!firstCard) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    const positions = Array.from(track.children, (card) =>
      Math.min(card.offsetLeft - firstCard.offsetLeft, maxScroll),
    );
    const target = direction === "next"
      ? positions.find((position) => position > track.scrollLeft + 1)
      : positions.findLast((position) => position < track.scrollLeft - 1);

    if (target === undefined) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: target, behavior: reduceMotion ? "instant" : "smooth" });
  };

  useEffect(() => {
    const root = sectionRef.current;
    const hoverCleanups = [];

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
        defaults: { ease: "back.out(1.7)" },
      });

      tl.fromTo(
        ".projects-title",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
      )
        .fromTo(
          ".projects-subheader",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4 },
          "-=0.3",
        );
    }, sectionRef);

    if (root) {
      // Card hover animations
      const cards = Array.from(root.querySelectorAll(".project-card"));
      cards.forEach((el) => {
        const onEnter = () => {
          gsap.to(el, {
            y: -4,
            scale: 1.01,
            duration: 0.25,
            ease: "power3.out",
            overwrite: true,
          });
        };

        const onLeave = () => {
          gsap.to(el, {
            y: 0,
            scale: 1,
            duration: 0.25,
            ease: "power3.out",
            overwrite: true,
          });
        };

        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);

        hoverCleanups.push(() => {
          el.removeEventListener("mouseenter", onEnter);
          el.removeEventListener("mouseleave", onLeave);
          gsap.killTweensOf(el);
        });
      });

      // Demo button hover animations
      const demoBtns = Array.from(root.querySelectorAll(".project-link-demo"));
      demoBtns.forEach((btn) => {
        const onEnter = () => {
          gsap.to(btn, {
            y: -2,
            scale: 1.03,
            backgroundColor: "rgba(0, 0, 0, 0.75)",
            duration: 0.2,
            ease: "power3.out",
            overwrite: true,
          });
        };

        const onLeave = () => {
          gsap.to(btn, {
            y: 0,
            scale: 1,
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            duration: 0.2,
            ease: "power3.out",
            overwrite: true,
          });
        };

        btn.addEventListener("mouseenter", onEnter);
        btn.addEventListener("mouseleave", onLeave);

        hoverCleanups.push(() => {
          btn.removeEventListener("mouseenter", onEnter);
          btn.removeEventListener("mouseleave", onLeave);
          gsap.killTweensOf(btn);
        });
      });

      // Code button hover animations
      const codeBtns = Array.from(root.querySelectorAll(".project-link-code"));
      codeBtns.forEach((btn) => {
        const onEnter = () => {
          gsap.to(btn, {
            y: -2,
            scale: 1.03,
            backgroundColor: "rgba(0, 0, 0, 0.75)",
            duration: 0.2,
            ease: "power3.out",
            overwrite: true,
          });
        };

        const onLeave = () => {
          gsap.to(btn, {
            y: 0,
            scale: 1,
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            duration: 0.2,
            ease: "power3.out",
            overwrite: true,
          });
        };

        btn.addEventListener("mouseenter", onEnter);
        btn.addEventListener("mouseleave", onLeave);

        hoverCleanups.push(() => {
          btn.removeEventListener("mouseenter", onEnter);
          btn.removeEventListener("mouseleave", onLeave);
          gsap.killTweensOf(btn);
        });
      });
    }

    return () => {
      hoverCleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="projects-section">
      <div className="projects-container">
        <div className="projects-heading">
          <div>
            <p className="section-title projects-title">My Projects</p>
            <h2 className="section-subheader projects-subheader">
              Side quests that escaped the lab notebook.
            </h2>
          </div>
          <div className="projects-controls">
            <button
              type="button"
              className="projects-arrow"
              aria-label="Previous projects"
              aria-controls="projects-track"
              aria-disabled={scrollEdges.start}
              onClick={() => scrollProjects("previous")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 12H5m7-7-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              className="projects-arrow"
              aria-label="Next projects"
              aria-controls="projects-track"
              aria-disabled={scrollEdges.end}
              onClick={() => scrollProjects("next")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <div
          id="projects-track"
          className="projects-content"
          ref={trackRef}
          role="region"
          aria-label="Project cards"
          tabIndex={0}
        >
          {PROJECTS.map((project, projectIndex) => (
            <div key={project.id} className="project-card-wrapper">
              <div className="project-card">
                {renderProjectMedia(project.media, project.title)}
                <div className="project-card-content">
                  <div className="project-details">
                    <p className="project-counter" aria-live="polite">
                      {projectIndex + 1} / {PROJECTS.length}
                    </p>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">
                      {project.description}
                    </p>
                  </div>
                  <div className="project-meta">
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="project-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.demoLink && (
                        <a
                          className="project-link project-link-demo"
                          href={project.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Demo
                        </a>
                      )}
                      {project.codeLink && (
                        <a
                          className="project-link project-link-code"
                          href={project.codeLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
