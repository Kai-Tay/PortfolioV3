import "./Home.css";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import lanyardImgFront from "../../assets/lanyard-photo-front.jpg";
import lanyardImgBack from "../../assets/lanyard-photo-back.jpg";
import Lanyard from "../../components/lanyard/Lanyard.jsx";

const name = "Kai Sheng";
const introKey = "portfolio.homeIntroPlayed";
let introPlayed = false;
try {
  introPlayed = sessionStorage.getItem(introKey) === "1";
} catch {
  // Storage may be disabled. Keep the in-memory flag for this page.
}

function Home() {
  const home = useRef(null);
  const [intro, setIntro] = useState(() =>
    !introPlayed && !window.location.hash && window.scrollY === 0 &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "typing" : "done"
  );
  const playing = intro !== "done";

  useLayoutEffect(() => {
    if (!playing) return;

    // Count the intro immediately so refreshing mid-animation skips it too.
    introPlayed = true;
    try {
      sessionStorage.setItem(introKey, "1");
    } catch {
      // The in-memory flag still prevents replays during navigation.
    }

    const section = home.current;
    const title = section.querySelector(".home-title");
    const greeting = title.querySelector(".home-greeting");
    const letters = title.querySelectorAll("span");
    const lanyard = section.querySelector(".lanyard");
    const details = section.querySelectorAll(".home-subtitle, .home-cta, .home-scroll");
    const nav = document.querySelector(".navbar");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => setIntro("done");

    const context = gsap.context(() => {
      gsap.set([nav, lanyard, greeting, ...details], { autoAlpha: 0 });
      gsap.set(letters, { opacity: 0 });
    });

    // Measure the real heading after the display font loads, before moving it.
    const play = context.add("play", () => {
      const rect = title.getBoundingClientRect();
      const scale = Math.min(0.8, (window.innerWidth * 0.8) / rect.width);
      const timeline = gsap.timeline({ onComplete: finish });
      timeline.set(title, {
        x: window.innerWidth / 2 - rect.left - rect.width / 2,
        y: window.innerHeight / 2 - rect.top - rect.height / 2,
        scale,
      });
      timeline.fromTo(greeting, { y: 12 }, { y: 0, autoAlpha: 1, duration: 0.4, ease: "power2.out" }, 0);
      letters.forEach((letter, index) => {
        const time = 0.1 + index * 0.105;
        timeline.set(letter, { opacity: 1, "--caret": 1 }, time);
        if (index) timeline.set(letters[index - 1], { "--caret": 0 }, time);
      });
      timeline
        .set(letters[letters.length - 1], { "--caret": 0 }, 1.2)
        .to(greeting, { autoAlpha: 0, duration: 0.16 })
        .to(title, { x: 0, y: 0, scale: 1, duration: 0.72, ease: "power3.inOut" }, "<")
        .call(() => setIntro("drop"))
        .to(lanyard, { autoAlpha: 1, duration: 0.18 })
        .to([nav, ...details], { autoAlpha: 1, stagger: 0.09, duration: 0.4 }, "<0.12");
    });

    let pending = true;
    const timer = window.setTimeout(start, 900);
    function start() {
      if (!pending) return;
      pending = false;
      play();
    }
    document.fonts.load('1em "RocketRaccoon"', name).then(start, start);

    const handleKey = event => {
      if (event.key === "Escape" || event.key === "Tab") finish();
    };
    window.addEventListener("keydown", handleKey);
    motion.addEventListener("change", finish);
    return () => {
      pending = false;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKey);
      motion.removeEventListener("change", finish);
      context.revert();
    };
  }, [playing]);

  return (
    <section id="home" className="home-section" ref={home} data-intro={intro}>
      <div className="home-container">
        <div className="home-info">
          {intro === "typing" ? (
            <h1 key="intro" className="home-title" aria-label={name}>
              <small className="home-greeting" aria-hidden="true">Hi, I’m</small>
              {Array.from(name, (letter, index) => <span key={index} aria-hidden="true">{letter}</span>)}
            </h1>
          ) : (
            <h1 className="home-title">{name}</h1>
          )}
          <p className="home-subtitle">
            Final Year Software engineering student at SMU
          </p>
          <a className="home-cta pill-link" href="#projects">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5v14m-5-5 5 5 5-5" />
            </svg>
            View projects
          </a>
        </div>
        <div className="lanyard">
          <Lanyard
            paused={intro === "typing"}
            position={[0, 0, 15]}
            gravity={[0, -30, 0]}
            backImage={lanyardImgFront}
            frontImage={lanyardImgBack}
          />
        </div>
      </div>
      <a className="home-scroll" href="#about">
        Scroll down for more <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

export default Home;
