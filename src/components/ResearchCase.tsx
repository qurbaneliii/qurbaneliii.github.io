import { ArrowUpRight } from 'lucide-react';
import { colorectalStudy as study } from '../data/projects';
import { ProjectActions } from './ProjectCard';

export function ResearchCase() {
  const { validation } = study;

  return (
    <article id={study.id} tabIndex={-1} aria-labelledby="research-title" className="research-case">
      <div className="research-intro">
        <p className="project-category">{study.category}</p>
        <h3 id="research-title">{study.name}</h3>
        <p className="research-summary">{study.summary}</p>
      </div>
      <div className="research-results">
        <a className="validation-review" href={validation.review.href}>
          {validation.review.label} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <h4>External preprocessing comparison</h4>
        <p className="cohort">{validation.cohort}</p>
        <p className="validation-conditions">{validation.conditions}</p>
        <table className="validation-table">
          <caption className="sr-only">Joint RMA and training-frozen preprocessing on the same external cohort</caption>
          <thead>
            <tr>
              <th scope="col">Metric</th>
              <th scope="col">Joint RMA</th>
              <th scope="col">Training-frozen</th>
            </tr>
          </thead>
          <tbody>
            {validation.rows.map(({ label, jointRma, trainingFrozen }) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{jointRma}</td>
                <td>{trainingFrozen}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="validation-errors">{validation.errorSummary}</p>
        <p className="result-scope">{validation.scope}</p>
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
