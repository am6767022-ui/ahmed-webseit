'use client';

import React, { useEffect, useRef } from 'react';

const experiences = [
  {
    id: 1,
    position: 'Auszubildender Koch',
    company: 'Kühn Hotelbetriebe OHG',
    location: 'Ostseebad Kühlungsborn',
    period: '09/2025 – heute',
    current: true,
    icon: '👨‍🍳',
    color: 'from-accent/10 to-accent/5',
    borderColor: 'border-accent/30',
    badgeColor: 'bg-accent/10 text-accent border-accent/20',
    highlights: [
      'Eingetragener Berufsausbildungsvertrag',
      'Registriert bei der IHK zu Rostock',
      'Praktische Küchenausbildung in einem 4-Sterne-Hotel',
      'Arbeiten in einem professionellen Küchenteam',
    ],
  },
  {
    id: 2,
    position: 'Mitarbeiter im Service/Küchenbereich',
    company: 'Strandhotel Fischland',
    location: 'Dierhagen',
    period: '11/2024 – 03/2025',
    current: false,
    icon: '🏨',
    color: 'from-primary/5 to-primary/3',
    borderColor: 'border-primary/20',
    badgeColor: 'bg-primary/5 text-primary border-primary/15',
    highlights: [
      'Unterstützung im Service und in der Küche',
      'Teamarbeit, Zuverlässigkeit und Arbeiten unter Zeitdruck',
      'Freundlicher Umgang mit Gästen und Kollegen',
    ],
  },
  {
    id: 3,
    position: 'Hilfskraft im Hotel- und Gastronomiebereich',
    company: 'Restaurant Pier 3',
    location: 'Waren (Müritz)',
    period: '07/2023 – 09/2023',
    current: false,
    icon: '🍽️',
    color: 'from-primary/5 to-primary/3',
    borderColor: 'border-primary/20',
    badgeColor: 'bg-primary/5 text-primary border-primary/15',
    highlights: [
      'Bedienung von Gästen und Unterstützung im Service',
      'Aufnahme und Weitergabe von Bestellungen',
      'Teamarbeit und Kommunikation mit dem Küchenteam',
    ],
  },
];

export default function BerufserfahrungSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    sectionRef?.current?.querySelectorAll('.scroll-reveal')?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="berufserfahrung"
      ref={sectionRef}
      className="py-20 bg-white"
      aria-labelledby="berufserfahrung-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-14 scroll-reveal">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/8 text-primary text-sm font-semibold mb-4 border border-primary/15">
            Mein Werdegang
          </span>
          <h2 id="berufserfahrung-heading" className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Berufserfahrung
          </h2>
          <div className="mt-3 w-16 h-1 bg-accent rounded-full mx-auto" aria-hidden="true" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-primary/30 to-transparent hidden sm:block"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {experiences?.map((exp, idx) => (
              <div
                key={exp?.id}
                className={`scroll-reveal scroll-reveal-delay-${idx + 1} relative sm:pl-20`}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-4 sm:left-5 top-6 w-6 h-6 rounded-full border-2 border-white shadow-md hidden sm:flex items-center justify-center z-10"
                  style={{ backgroundColor: exp?.current ? '#c9a84c' : '#1a2744' }}
                  aria-hidden="true"
                >
                  {exp?.current && (
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  )}
                </div>

                {/* Card */}
                <article
                  className={`bg-gradient-to-br ${exp?.color} border ${exp?.borderColor} rounded-2xl p-6 card-hover`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl" aria-hidden="true">{exp?.icon}</span>
                      <div>
                        <h3 className="text-lg font-bold text-foreground leading-tight">
                          {exp?.position}
                        </h3>
                        <p className="text-primary font-semibold text-sm mt-0.5">
                          {exp?.company}
                        </p>
                        <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                          {exp?.location}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 shrink-0">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${exp?.badgeColor}`}>
                        {exp?.period}
                      </span>
                      {exp?.current && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
                          ● Aktuell
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-2" role="list">
                    {exp?.highlights?.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <svg
                          className="w-4 h-4 text-accent mt-0.5 shrink-0"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          aria-hidden="true"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}