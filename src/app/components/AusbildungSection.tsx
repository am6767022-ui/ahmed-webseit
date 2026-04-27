'use client';

import React, { useEffect, useRef } from 'react';

const educations = [
  {
    id: 1,
    degree: 'Berufsvorbereitungsjahr (BVJA)',
    institution: 'Reg. Berufliches Bildungszentrum Neubrandenburg GeSoTec',
    location: 'Neubrandenburg',
    period: 'Schuljahr 2023/24',
    icon: '🏫',
    color: 'bg-primary',
    details: ['Klassen BVJA31 und BVJA34', 'Halbjahreszeugnis: Februar 2024', 'Jahreszeugnis: Juli 2024'],
    teacherNote: 'Ahmed zeigt eine gleichbleibend gute Lernbereitschaft. Er beteiligt sich aktiv und interessiert am Unterricht und bringt häufig sein umfangreiches Vorwissen ein.',
    status: 'Abgeschlossen',
    statusColor: 'bg-green-50 text-green-700 border-green-200',
  },
  {
    id: 2,
    degree: 'Allgemeine Sekundarschule (Thanaweya Amma)',
    institution: 'Gymnasium des Märtyrers Mahmoud Monir Younis',
    location: 'Faqus, Provinz Sharkia, Ägypten',
    period: '2021',
    icon: '🎓',
    color: 'bg-accent',
    details: [
      'Gesamtnote: 259/410 Punkte',
      'Zeugnissnummer: 12202',
      'Beglaubigte deutsche Übersetzung vorhanden',
    ],
    teacherNote: 'Anerkennung in Mecklenburg-Vorpommern wird beantragt.',
    status: 'Anerkennung beantragt',
    statusColor: 'bg-amber-50 text-amber-700 border-amber-200',
  },
];

const subjects = [
  { name: 'Arabische Sprache', grade: '47/80' },
  { name: 'Englisch (1. Fremdsprache)', grade: '39/50' },
  { name: '2. Fremdsprache', grade: '35/40' },
  { name: 'Chemie', grade: '43/60' },
  { name: 'Physik', grade: '30/60' },
  { name: 'Reine Mathematik', grade: '30/60' },
  { name: 'Angewandte Mathematik', grade: '35/60' },
];

export default function AusbildungSection() {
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
      id="ausbildung"
      ref={sectionRef}
      className="py-20 bg-secondary"
      aria-labelledby="ausbildung-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-14 scroll-reveal">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            Bildungsweg
          </span>
          <h2 id="ausbildung-heading" className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Ausbildung & Schulbildung
          </h2>
          <div className="mt-3 w-16 h-1 bg-accent rounded-full mx-auto" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {educations?.map((edu, idx) => (
            <article
              key={edu?.id}
              className={`scroll-reveal scroll-reveal-delay-${idx + 1} bg-white rounded-2xl shadow-sm border border-border overflow-hidden card-hover`}
            >
              {/* Card header */}
              <div className={`${edu?.color} p-5 text-white`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-3xl" aria-hidden="true">{edu?.icon}</span>
                    <h3 className="text-lg font-bold mt-2 leading-tight">{edu?.degree}</h3>
                    <p className="text-white/80 text-sm mt-1">{edu?.institution}</p>
                  </div>
                  <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold border ${edu?.statusColor}`}>
                    {edu?.status}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-5">
                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {edu?.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {edu?.location}
                  </span>
                </div>

                <ul className="space-y-2 mb-4" role="list">
                  {edu?.details?.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <svg className="w-4 h-4 text-accent mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {d}
                    </li>
                  ))}
                </ul>

                <div className="bg-muted rounded-xl p-3 border border-border">
                  <p className="text-xs text-muted-foreground italic leading-relaxed">
                    {edu?.teacherNote}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Subject grades table */}
        <div className="mt-10 scroll-reveal scroll-reveal-delay-3">
          <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-gradient-to-r from-primary/5 to-transparent">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <span aria-hidden="true">📊</span>
                Fächerübersicht – Thanaweya Amma 2021
              </h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {subjects?.map((subj) => (
                  <div
                    key={subj?.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-secondary border border-border"
                  >
                    <span className="text-sm text-foreground font-medium">{subj?.name}</span>
                    <span className="text-sm font-bold text-accent ml-2 shrink-0">{subj?.grade}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-muted-foreground text-center">
                Gesamtnote: <strong className="text-foreground">259/410 Punkte</strong> · Religionsunterricht, Nationale Bildung und Wirtschaftswissenschaften: Bestanden
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}