import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-content">
        <span>{profile.name}</span>
        <a href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
