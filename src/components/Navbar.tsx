import React, { useEffect, useRef, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { ResumeLink } from './ResumeLink';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Work', href: '#projects' },
  { label: 'Approach', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Header state and active section share one scroll reading per frame.
  // The active section is the last one whose top has passed the reading line.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 20);

      const readingLine = Math.max(140, window.innerHeight * 0.3);
      const atPageEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = NAV_LINKS.filter(({ href }) => {
        const section = document.querySelector(href);
        return section !== null && section.getBoundingClientRect().top <= readingLine;
      });
      const current = atPageEnd ? NAV_LINKS[NAV_LINKS.length - 1] : passed[passed.length - 1];
      setActiveHref(current?.href ?? '');
    };
    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  // Direct links such as /#skills: the browser looks for the section before React
  // renders it, so scroll there on mount and once more when web fonts settle.
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (!section) return;

    const align = () => section.scrollIntoView({ behavior: 'instant' });
    align();
    const alignedAt = window.scrollY;
    document.fonts.ready.then(() => {
      if (window.scrollY === alignedAt) align();
    });
  }, []);

  // While the drawer is open: lock scrolling, keep focus inside, close on Escape or desktop width
  useEffect(() => {
    if (!menuOpen) return;

    const menuButton = menuButtonRef.current;
    const desktop = window.matchMedia('(min-width: 1201px)');
    const close = () => setMenuOpen(false);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key !== 'Tab') return;

      const items = drawerRef.current?.querySelectorAll<HTMLElement>('a, button');
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    drawerRef.current?.querySelector<HTMLElement>('button')?.focus();
    window.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', close);
      menuButton?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#" className="nav-brand">
          <span className="brand-mark" aria-hidden="true">NA</span>
          <span className="brand-text">Noman Ahmad</span>
        </a>

        <nav className="nav-menu" aria-label="Main Navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-item"
                  aria-current={activeHref === link.href ? 'location' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-right">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link-subtle"
            aria-label="GitHub Profile"
          >
            <GithubIcon size={16} />
            <span className="nav-link-text">GitHub</span>
          </a>

          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link-subtle"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={16} />
            <span className="nav-link-text">LinkedIn</span>
          </a>

          <ResumeLink className="btn btn-sm btn-outline btn-resume nav-resume">
            <span className="nav-resume-verb">View </span>Resume
          </ResumeLink>

          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-overlay" onClick={() => setMenuOpen(false)}>
          <div
            ref={drawerRef}
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-drawer-top">
              <span className="mobile-drawer-brand">Noman Ahmad</span>
              <button
                type="button"
                className="mobile-close"
                onClick={() => setMenuOpen(false)}
                aria-label="Close Menu"
              >
                <X size={20} />
              </button>
            </div>

            <ul className="mobile-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="mobile-item"
                    aria-current={activeHref === link.href ? 'location' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mobile-drawer-actions">
              <ResumeLink className="btn btn-primary mobile-resume-link" />
              <div className="mobile-social-row">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm mobile-social-link"
                >
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm mobile-social-link"
                >
                  <LinkedinIcon size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
