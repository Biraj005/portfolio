import { ExternalLink } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import SectionHeading from './SectionHeading';
import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Work"
          description="Full-stack applications spanning booking systems, real-time chat, and microservices."
        />

        <div className="projects__grid">
          {projects.map((project) => (
            <article key={project.name} className="card project-card">
              <div className="project-card__header">
                <h3 className="project-card__title">{project.name}</h3>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-card__link"
                  aria-label={`View ${project.name} on GitHub`}
                >
                  <GitHubIcon size={18} />
                  <ExternalLink size={14} />
                </a>
              </div>

              <div className="project-card__tags">
                {project.tech.map((tech) => (
                  <span key={tech} className="tag tag--accent">
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="project-card__list">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
