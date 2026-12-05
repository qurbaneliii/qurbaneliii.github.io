import { productProjects, supportingProjects } from '../data/projects';
import { GitHubStats } from './GitHubStats';
import { ProjectCard } from './ProjectCard';
import { ResearchCase } from './ResearchCase';

export function Projects() {
  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="section work-section">
      <div className="shell">
        <h2 id="projects-title">Selected work</h2>
        <ResearchCase />
        <h2 className="work-subhead">Applied AI systems</h2>
        <div className="featured-projects">
          {productProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
        <h2 className="work-subhead">Automation &amp; developer tools</h2>
        <div className="other-projects">
          {supportingProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
        <GitHubStats />
      </div>
    </section>
  );
}
