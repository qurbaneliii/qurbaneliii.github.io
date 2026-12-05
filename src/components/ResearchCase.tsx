import { ArrowUpRight } from 'lucide-react';
import { colorectalStudy as study } from '../data/projects';
import { ProjectActions } from './ProjectCard';

export function ResearchCase() {
  return (
    <article id={study.id} tabIndex={-1} aria-labelledby="research-title" className="research-case">
      <div className="research-intro">
        <p className="project-category">{study.category}</p>
        <h3 id="research-title">{study.name}</h3>
        <p className="research-summary">{study.summary}</p>
      </div>
      <div className="research-results">
        <h4>External validation</h4>
        <p className="cohort">{study.externalCohort}</p>
        <dl className="result-list">
          {study.results.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="result-scope">{study.scope}</p>
        <details className="study-chart">
          <summary>View validation curves</summary>
          <a href={study.chart.original} aria-label="Open the full-size validation curves on GitHub">
            <img
              src={study.chart.src}
              width={study.chart.width}
              height={study.chart.height}
              alt={study.chart.alt}
              loading="lazy"
              decoding="async"
            />
          </a>
        </details>
      </div>
      <div className="research-methods">
        <p>{study.methods}</p>
        <p className="project-proof">{study.proof}</p>
        <ul className="tech-list" aria-label="Technologies">
          {study.tech.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <ProjectActions project={study} />
        <a className="manuscript-link" href={study.manuscript}>
          Read the manuscript <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
