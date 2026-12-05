import { ArrowUpRight, ChartNoAxesColumnIncreasing, Github, Linkedin, Mail, PenLine } from 'lucide-react';
import { profile } from '../data/profile';

const links = [
  { label: 'GitHub', href: profile.github, icon: Github },
  { label: 'Kaggle', href: profile.kaggle, icon: ChartNoAxesColumnIncreasing },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'Medium', href: profile.medium, icon: PenLine },
];

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="section">
      <div className="shell">
        <div className="contact-panel">
          <div>
            <h2 id="contact-title">Let’s talk.</h2>
            <p>Open to collaborations and opportunities in AI engineering and data science.</p>
            <div className="contact-links">
              {links.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href}><Icon size={16} aria-hidden="true" /> {label}</a>
              ))}
            </div>
          </div>
          <a href={'mailto:' + profile.email} className="button button-primary">
            <Mail size={17} aria-hidden="true" /> Email me <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
