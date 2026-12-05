import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '../data/projects';

export function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="project-actions">
      <a className="project-evidence" href={project.evidence.href}>
        {project.evidence.label}<span className="sr-only"> for {project.name}</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
      <a className="project-source" href={project.repository}>
        <Github size={16} aria-hidden="true" /> Source<span className="sr-only"> code for {project.name}</span>
      </a>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const headingId = project.id + '-title';

  return (
    <article id={project.id} tabIndex={-1} aria-labelledby={headingId} className="project-card">
      <div className="project-heading">
        <p className="project-category">{project.category}</p>
        <h3 id={headingId}>{project.name}</h3>
      </div>
      {project.image && (
        <figure className="project-figure">
          <img
            src={project.image.src}
            width={project.image.width}
            height={project.image.height}
            alt={project.image.alt}
            loading="lazy"
            decoding="async"
          />
          <figcaption>{project.image.caption}</figcaption>
        </figure>
      )}
      <div className="project-content">
        <p className="project-description">{project.summary}</p>
        {project.proof && <p className="project-proof">{project.proof}</p>}
        <ul className="tech-list" aria-label="Technologies">
          {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="project-end">
          <ProjectActions project={project} />
          {project.linkNote && <p className="project-note">{project.linkNote}</p>}
        </div>
      </div>
    </article>
  );
}
