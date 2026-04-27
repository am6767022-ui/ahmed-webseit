'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    // Cursor glow on CTA button
    const btn = document.querySelector('[data-glow-btn]') as HTMLButtonElement;
    if (!btn) return;
    const handleMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--x', `${e.clientX - rect.left}px`);
      btn.style.setProperty('--y', `${e.clientY - rect.top}px`);
    };
    btn.addEventListener('mousemove', handleMove);
    return () => btn.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden hero-bg-pattern bg-gradient-to-br from-white via-secondary to-white pt-16"
      aria-label="Startseite"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-1/3 left-1/5 w-48 h-48 rounded-full bg-primary/5 blur-2xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-border/30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-border/20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Text Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left" suppressHydrationWarning>
            {/* Eyebrow badge */}
            <div
              className="opacity-0-init animate-slide-in-blur delay-200 inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 text-sm font-medium text-accent"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
              Bewerber für Ausbildung im IT-Bereich
            </div>

            {/* Name */}
            <h1
              className="opacity-0-init animate-slide-in-blur delay-300 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-4"
            >
              Ahmed Mohamed{' '}
              <span className="gradient-text">Nagiup</span>
            </h1>

            {/* Subtitle */}
            <p
              className="opacity-0-init animate-slide-in-blur delay-400 text-lg sm:text-xl text-muted-foreground font-medium mb-3"
            >
              Fachinformatiker für Systemintegration · IT-Systemelektroniker
            </p>

            {/* Short intro */}
            <p
              className="opacity-0-init animate-slide-in-blur delay-500 text-base text-muted-foreground leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
            >
              Engagierter und lernbereiter junger Mann aus Ostseebad Kühlungsborn.
              Leidenschaft für IT, Netzwerktechnik und Systemadministration.
              Auf der Suche nach einem Ausbildungsplatz im IT-Bereich.
            </p>

            {/* CTA Buttons */}
            <div
              className="opacity-0-init animate-slide-in-blur delay-600 flex flex-col sm:flex-row items-center lg:items-start gap-3 justify-center lg:justify-start"
            >
              <button
                data-glow-btn
                onClick={() => scrollTo('dokumente')}
                className="btn-gold text-primary-foreground px-6 py-3 rounded-full font-semibold text-base min-h-[44px] flex items-center gap-2 shadow-lg"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
                Lebenslauf ansehen
              </button>

              <button
                onClick={() => scrollTo('dokumente')}
                className="px-6 py-3 rounded-full font-semibold text-base min-h-[44px] flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-200"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
                Zeugnisse ansehen
              </button>

              <button
                onClick={() => scrollTo('kontakt')}
                className="px-6 py-3 rounded-full font-semibold text-base min-h-[44px] flex items-center gap-2 text-muted-foreground hover:text-foreground border border-border hover:border-foreground transition-all duration-200"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Kontakt aufnehmen
              </button>
            </div>

            {/* Quick stats */}
            <div
              className="opacity-0-init animate-slide-in-blur delay-800 mt-10 grid grid-cols-3 gap-4 max-w-sm mx-auto lg:mx-0"
            >
              {[
                { value: 'B1', label: 'Deutschkenntnisse' },
                { value: '2+', label: 'Jahre Erfahrung' },
                { value: 'IHK', label: 'Registriert' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-2xl font-extrabold text-primary">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Photo */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="opacity-0-init animate-scale-in-blur delay-300 relative">
              {/* Decorative rings */}
              <div className="absolute inset-0 -m-6 rounded-full border-2 border-accent/20 photo-ring-1" aria-hidden="true" />
              <div className="absolute inset-0 -m-12 rounded-full border border-accent/10 photo-ring-2" aria-hidden="true" />
              <div className="absolute inset-0 -m-20 rounded-full border border-primary/5 photo-ring-3" aria-hidden="true" />

              {/* Gold accent corner decoration */}
              <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-accent/15 border-2 border-accent/30 flex items-center justify-center z-10" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>

              {/* Photo container */}
              <div className="animate-float-photo relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-white shadow-2xl ring-4 ring-accent/20">
                <AppImage
                  src="/assets/images/ChatGPT_Image_Apr_25__2026__01_12_44_AM-1777232545846.png"
                  alt="Ahmed Mohamed Nagiup – Professionelles Bewerbungsfoto in dunkelblauem Anzug mit schwarzer Krawatte auf weißem Hintergrund"
                  fill
                  priority
                  sizes="(max-width: 640px) 256px, (max-width: 1024px) 320px, 384px"
                  className="object-cover object-center"
                />
              </div>

              {/* Location badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white shadow-lg rounded-full px-4 py-2 flex items-center gap-2 border border-border text-sm font-medium text-foreground whitespace-nowrap z-10">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2.5" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Kühlungsborn, MV
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50" aria-hidden="true">
          <span className="text-xs text-muted-foreground">Scrollen</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-bounce">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </section>
  );
}