'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'Startseite', href: '#hero' },
  { label: 'Über mich', href: '#ueber-mich' },
  { label: 'Erfahrung', href: '#berufserfahrung' },
  { label: 'Ausbildung', href: '#ausbildung' },
  { label: 'Fähigkeiten', href: '#faehigkeiten' },
  { label: 'Dokumente', href: '#dokumente' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('#hero')}
            className="flex items-center gap-2 group"
            aria-label="Zur Startseite"
          >
            <AppLogo size={36} />
            <span className="font-bold text-lg tracking-tight text-primary hidden sm:block">
              Ahmed Nagiup
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Hauptnavigation">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`nav-link px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-accent active' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('#kontakt')}
              className="hidden sm:inline-flex items-center gap-2 btn-gold text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold"
            >
              Kontakt
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
              aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
              aria-expanded={menuOpen}
            >
              <span
                className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Panel */}
      <div
        className={`mobile-menu fixed top-0 right-0 z-50 h-full w-72 bg-white shadow-2xl md:hidden flex flex-col pt-20 pb-8 px-6 ${
          menuOpen ? 'open' : ''
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobilnavigation"
      >
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
          aria-label="Menü schließen"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <nav className="flex flex-col gap-2" aria-label="Mobilnavigation">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className={`text-left px-4 py-3 rounded-xl text-base font-medium transition-colors min-h-[44px] ${
                activeSection === link.href.replace('#', '')
                  ? 'bg-secondary text-accent' :'text-foreground hover:bg-secondary'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-border">
          <button
            onClick={() => handleNavClick('#kontakt')}
            className="w-full btn-gold text-primary-foreground px-6 py-3 rounded-full text-base font-semibold min-h-[44px]"
          >
            Kontakt aufnehmen
          </button>
        </div>
      </div>
    </>
  );
}