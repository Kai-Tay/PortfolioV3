import "./Home.css";

import lanyardImgFront from "../../assets/lanyard-photo-front.jpg";
import lanyardImgBack from "../../assets/lanyard-photo-back.jpg";
import Lanyard from "../../components/lanyard/Lanyard.jsx";

function Home() {
  return (
    <section id="home" className="home-section">
      <div className="home-container">
        <div className="home-info">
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
