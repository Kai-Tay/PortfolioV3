import "./Home.css";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import lanyardImgFront from "../../assets/lanyard-photo-front.jpg";
import lanyardImgBack from "../../assets/lanyard-photo-back.jpg";
import Lanyard from "../../components/lanyard/Lanyard.jsx";

function Home() {
  const infoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".home-title",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
      ).fromTo(
        ".home-subtitle, .home-cta",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.7",
      );
    }, infoRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="home-section">
      <div className="home-container">
        <div className="home-info" ref={infoRef}>
          <h1 className="home-title">Kai Sheng</h1>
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
            position={[0, 0, 15]}
            gravity={[0, -30, 0]}
            backImage={lanyardImgFront}
            frontImage={lanyardImgBack}
          />
        </div>
      </div>
    </section>
  );
}

export default Home;
