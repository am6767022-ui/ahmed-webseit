'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Document {
  id: number;
  title: string;
  description: string;
  filename: string;
  path: string;
  icon: string;
  color: string;
  badgeText: string;
  badgeColor: string;
}

const documents: Document[] = [
  {
    id: 1,
    title: 'Lebenslauf',
    description: 'Bewerbung um einen Ausbildungsplatz im IT-Bereich',
    filename: 'Lebenslauf.pdf',
    path: '/assets/documents/Lebenslauf.pdf',
    icon: '📄',
    color: 'from-primary/10 to-primary/5',
    badgeText: 'Lebenslauf',
    badgeColor: 'bg-primary/10 text-primary border-primary/20',
  },
  {
    id: 2,
    title: 'Goethe-Zertifikat B1',
    description: 'Deutschzertifikat B1 · Modul Hören: 92/100 Punkte · Geprüft 15.11.2025',
    filename: 'goethe-b1.pdf',
    path: '/assets/documents/goethe-b1.pdf',
    icon: '🏆',
    color: 'from-accent/10 to-accent/5',
    badgeText: 'Sprachzertifikat',
    badgeColor: 'bg-accent/10 text-accent border-accent/20',
  },
  {
    id: 3,
    title: 'Schulzeugnisse RBB 2024',
    description: 'Jahres- und Halbjahreszeugnis · Berufsvorbereitungsjahr 2023/24',
    filename: 'Schulzeugnisse RBB 2024.pdf',
    path: '/assets/documents/Schulzeugnisse%20RBB%202024.pdf',
    icon: '📋',
    color: 'from-blue-50 to-blue-50/50',
    badgeText: 'Schulzeugnis',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    id: 4,
    title: 'Ägyptisches Abschlusszeugnis',
    description: 'Thanaweya Amma · Beglaubigte Übersetzung · Anerkennung wird beantragt',
    filename: 'Thanaweya Amma — Beglaubigte Übersetzung.pdf',
    path: '/assets/documents/Thanaweya%20Amma%20%E2%80%94%20Beglaubigte%20%C3%9Cbersetzung.pdf',
    icon: '🎓',
    color: 'from-green-50 to-green-50/50',
    badgeText: 'Abschlusszeugnis',
    badgeColor: 'bg-green-50 text-green-700 border-green-200',
  },
];

function DocumentCard({ doc }: { doc: Document }) {
  const [fileExists] = useState(true);

  return (
    <article
      className={`doc-card bg-gradient-to-br ${doc.color} rounded-2xl border border-border overflow-hidden shadow-sm`}
    >
      {/* Card header */}
      <div className="p-5 pb-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-border flex items-center justify-center text-2xl shrink-0" aria-hidden="true">
              {doc.icon}
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground leading-tight">{doc.title}</h3>
              <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${doc.badgeColor}`}>
                {doc.badgeText}
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          {doc.description}
        </p>

        {/* Filename */}
        <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground bg-white/60 rounded-lg px-3 py-2 border border-border/50">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          <span className="truncate font-mono">{doc.filename}</span>
        </div>
      </div>

      {/* Card footer */}
      {fileExists ? (
        <div className="px-5 pb-5 flex gap-2">
          <a
            href={doc.path}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-all duration-200 min-h-[44px] hover:shadow-md active:scale-95"
            aria-label={`${doc.title} ansehen`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            Ansehen
          </a>
          <a
            href={doc.path}
            download={doc.filename}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-primary-foreground text-sm font-semibold hover:bg-accent/90 transition-all duration-200 min-h-[44px] hover:shadow-md active:scale-95"
            aria-label={`${doc.title} herunterladen`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Herunterladen
          </a>
        </div>
      ) : (
        <div className="px-5 pb-5">
          <div className="flex items-center gap-2 px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-700">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            Dokument nicht gefunden – bitte Datei in public/assets/documents hochladen.
          </div>
        </div>
      )}
    </article>
  );
}

export default function DokumenteSection() {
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
    sectionRef.current?.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="dokumente"
      ref={sectionRef}
      className="py-20 bg-secondary"
      aria-labelledby="dokumente-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-14 scroll-reveal">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/8 text-primary text-sm font-semibold mb-4 border border-primary/15">
            Bewerbungsunterlagen
          </span>
          <h2 id="dokumente-heading" className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Dokumente
          </h2>
          <div className="mt-3 w-16 h-1 bg-accent rounded-full mx-auto" aria-hidden="true" />
          <p className="mt-4 text-base text-muted-foreground max-w-xl mx-auto">
            Alle Bewerbungsunterlagen stehen zum Ansehen und Herunterladen bereit.
            PDF-Dateien öffnen sich in einem neuen Tab.
          </p>
        </div>

        {/* BENTO GRID AUDIT:
            Array has 4 cards: [Lebenslauf, Goethe-Zertifikat, Schulzeugnisse, Thanaweya Amma]
            grid-cols-2:
            Row 1: [col-1: Lebenslauf cs-1] [col-2: Goethe-Zertifikat cs-1]
            Row 2: [col-1: Schulzeugnisse cs-1] [col-2: Thanaweya Amma cs-1]
            Placed 4/4 cards ✓
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {documents.map((doc, idx) => (
            <div
              key={doc.id}
              className={`scroll-reveal scroll-reveal-delay-${idx + 1}`}
            >
              <DocumentCard doc={doc} />
            </div>
          ))}
        </div>

        {/* Info note */}
        <div className="mt-8 scroll-reveal scroll-reveal-delay-5 p-4 bg-white rounded-2xl border border-border shadow-sm">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Datenschutzhinweis</p>
              <p className="text-xs text-muted-foreground mt-1">
                Diese Dokumente werden ausschließlich zu Bewerbungszwecken bereitgestellt. 
                Bei Fragen wenden Sie sich bitte direkt per E-Mail oder Telefon an mich.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}