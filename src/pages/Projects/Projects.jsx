import SocialIcon from "../../components/SocialIcon";
import "./Projects.css";
import PortfolioSection from "../../components/PortfolioSection";
import { PROJECTS } from "../../data/projects";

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

export default function Projects() {
  return (
    <PortfolioSection id="projects" number="03" label="My projects" title="Side quests that escaped the lab notebook.">
      {PROJECTS.map((project) => (
        <article key={project.id} className="project">
          {renderProjectMedia(project.media, project.title)}
          <div className="project-copy">
            <h3 className="entry-heading">{project.title}</h3>
            <p>{project.description}</p>
            <p className="project-tools tech-stack">{project.tags.join("\u00a0· ")}</p>
            {(project.demoLink || project.codeLink) && (
              <div className="portfolio-links">
                {project.demoLink && <a className="pill-link" href={project.demoLink} target="_blank" rel="noopener noreferrer"><SocialIcon label="Demo" />Live demo</a>}
                {project.codeLink && <a className="pill-link" href={project.codeLink} target="_blank" rel="noopener noreferrer"><SocialIcon label="GitHub" />View code</a>}
              </div>
            )}
          </div>
        </article>
      ))}
    </PortfolioSection>
  );
}
