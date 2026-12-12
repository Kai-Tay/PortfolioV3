import { useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PortfolioSection from "../../components/PortfolioSection";
import { WORK_EXPERIENCE } from "../../data/work";
import "./Work.css";

function Experience({ job }) {
  const [open, setOpen] = useState(false);
  const expandable = Boolean(job.highlights?.length || job.tags?.length);
  const detailsId = "experience-" + job.id;

  return (
    <article className="experience">
      <p className={job.duration === "Present" ? "experience-date current" : "experience-date"}>
        {job.duration.replace(" - ", " – ")}
      </p>
      <div className="experience-body">
        {job.logo ? (
          <img className="experience-logo" src={job.logo} alt="" />
        ) : (
          <span className="experience-logo" aria-hidden="true">{job.company[0]}</span>
        )}
        <h3 className="entry-heading">
          {expandable ? (
            <button type="button" aria-expanded={open} aria-controls={detailsId}
              onClick={() => setOpen(!open)}>
              {job.company}
              <span className="experience-toggle" aria-hidden="true"><span>+</span></span>
            </button>
          ) : job.company}
        </h3>
        <p className="experience-role">{job.role}</p>
        <p className="experience-summary">{job.summary}</p>
        {expandable && (
          <div className="experience-details" id={detailsId} aria-hidden={!open}
            onTransitionEnd={() => ScrollTrigger.refresh()}>
            <div>
              {job.highlights?.length > 0 && (
                <ul>{job.highlights.map(item => <li key={item}>{item}</li>)}</ul>
              )}
              {job.tags?.length > 0 && (
                <p className="experience-tools tech-stack">{job.tags.join("\u00a0· ")}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <PortfolioSection id="work" number="02" label="Work experience" title="Places that paid me to do actual work.">
      {WORK_EXPERIENCE.map(job => <Experience key={job.id} job={job} />)}
    </PortfolioSection>
  );
}
