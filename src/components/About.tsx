import { ArrowUpRight } from 'lucide-react';
import { colorectalStudy, projects } from '../data/projects';

const skills = [
  { group: 'ML evaluation', tools: 'R, Python, grouped validation', evidence: [colorectalStudy.id] },
  { group: 'Document intelligence', tools: 'PDF processing, retrieval, PostgreSQL', evidence: ['ddr-intelligence'] },
  { group: 'AI workflows', tools: 'FastAPI, React, human approval', evidence: ['aria', 'flowpilot'] },
];

export function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="about section">
      <div className="shell about-layout">
        <div>
          <h2 id="about-title">About me</h2>
          <p>I work across data pipelines, model evaluation, and the interfaces that people use to inspect the results.</p>
          <p id="focus" tabIndex={-1}>My current focus is tracing outputs back to their sources and testing how models behave on unfamiliar data.</p>
        </div>
        <div id="skills" tabIndex={-1}>
          <h3>Skills in practice</h3>
          <ul className="skill-list">
            {skills.map(({ group, tools, evidence }) => (
              <li key={group}>
                <h4>{group}</h4>
                <p>{tools}</p>
                <div className="skill-evidence">
                  {projects.filter(({ id }) => evidence.includes(id)).map((project) => (
                    <a key={project.id} href={'#' + project.id}>
                      {project.name} <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
