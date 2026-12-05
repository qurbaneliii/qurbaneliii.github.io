import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { colorectalStudy, productProjects } from '../data/projects';
import { profile } from '../data/profile';

const caseLinks = [
  { id: colorectalStudy.id, label: 'Colorectal cancer research', type: 'Research' },
  ...productProjects.map(({ id, name, category }) => ({ id, label: name, type: category })),
];

export function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="hero-title" className="hero">
      <div className="shell hero-layout">
        <div className="hero-content">
          <p className="role">AI engineering &amp; applied machine learning</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-summary">
            I build AI systems for documents and content, and study how machine learning holds up on real-world data.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View selected work <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="button button-secondary" href="#contact">Contact <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <nav className="case-index" aria-label="Featured case studies">
          <p>Featured case studies</p>
          <ul>
            {caseLinks.map(({ id, label, type }) => (
              <li key={id}>
                <a href={'#' + id}>
                  <span><strong>{label}</strong><small>{type}</small></span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
