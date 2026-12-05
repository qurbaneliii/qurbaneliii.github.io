import { ChartNoAxesColumnIncreasing, Github, Menu, X } from 'lucide-react';
import { useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { profile } from '../data/profile';

const navItems = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function handleEscape(event: KeyboardEvent<HTMLElement>) {
    if (menuOpen && event.key === 'Escape') {
      event.preventDefault();
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  function followSection(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const section = document.getElementById(event.currentTarget.hash.slice(1));
    section?.focus({ preventScroll: true });
    setMenuOpen(false);
  }

  return (
    <header
      className="site-header"
      onKeyDown={handleEscape}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
    >
      <nav className="shell nav" aria-label="Main navigation">
        <a href="#home" className="brand" aria-label={profile.name + ', home'} onClick={followSection}>
          <span className="brand-mark" aria-hidden="true">QF</span>
          <span aria-hidden="true">{profile.name}</span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          ref={menuButton}
          aria-controls="site-links"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          Menu
        </button>
        <div id="site-links" className="nav-links" data-open={menuOpen}>
          {navItems.map(({ label, href }) => (
            <a key={href} href={href} onClick={followSection}>{label}</a>
          ))}
          <a className="nav-profile" href={profile.github}>
            <Github size={17} aria-hidden="true" /> GitHub
          </a>
          <a className="nav-profile" href={profile.kaggle}>
            <ChartNoAxesColumnIncreasing size={17} aria-hidden="true" /> Kaggle
          </a>
        </div>
      </nav>
    </header>
  );
}
