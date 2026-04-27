'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function KontaktSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState({ name: '', email: '', nachricht: '' });
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Kontaktanfrage von ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nE-Mail: ${formState.email}\n\nNachricht:\n${formState.nachricht}`
    );
    window.location.href = `mailto:am6767022@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const contactInfo = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
      label: 'E-Mail',
      value: 'am6767022@gmail.com',
      href: 'mailto:am6767022@gmail.com',
      cta: 'E-Mail schreiben',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
      label: 'Telefon',
      value: '017645081104',
      href: 'tel:+4917645081104',
      cta: 'Anrufen',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      label: 'Adresse',
      value: 'Wald Straße 28, 18225 Ostseebad Kühlungsborn, Mecklenburg-Vorpommern',
      href: 'https://maps.google.com/?q=Wald+Straße+28,+18225+Ostseebad+Kühlungsborn',
      cta: 'Karte öffnen',
    },
  ];

  return (
    <section
      id="kontakt"
      ref={sectionRef}
      className="py-20 bg-white"
      aria-labelledby="kontakt-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-14 scroll-reveal">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            In Kontakt treten
          </span>
          <h2 id="kontakt-heading" className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Kontakt
          </h2>
          <div className="mt-3 w-16 h-1 bg-accent rounded-full mx-auto" aria-hidden="true" />
          <p className="mt-4 text-base text-muted-foreground max-w-lg mx-auto">
            Ich freue mich über Ihre Kontaktaufnahme – sei es für Ausbildungsangebote, 
            Jobangebote oder allgemeine Anfragen.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info cards */}
          <div className="scroll-reveal scroll-reveal-delay-1 space-y-4">
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="bg-secondary rounded-2xl p-5 border border-border card-hover"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-foreground leading-relaxed break-words">
                      {item.value}
                    </p>
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1.5 mt-2 text-accent text-sm font-semibold hover:underline transition-colors"
                    >
                      {item.cta}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}

            {/* Availability badge */}
            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-5 text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
                <span className="text-sm font-bold">Aktuell verfügbar</span>
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                Ich bin aktiv auf der Suche nach einem Ausbildungsplatz als{' '}
                <strong className="text-white">Fachinformatiker für Systemintegration</strong> oder{' '}
                <strong className="text-white">IT-Systemelektroniker</strong>.
              </p>
              <div className="mt-4 flex gap-2">
                <a
                  href="mailto:am6767022@gmail.com"
                  className="flex-1 text-center px-4 py-2.5 bg-accent text-primary-foreground rounded-xl text-sm font-bold hover:bg-accent/90 transition-colors min-h-[44px] flex items-center justify-center"
                >
                  Jetzt bewerben
                </a>
                <a
                  href="tel:+4917645081104"
                  className="flex-1 text-center px-4 py-2.5 bg-white/15 text-white rounded-xl text-sm font-bold hover:bg-white/25 transition-colors min-h-[44px] flex items-center justify-center border border-white/20"
                >
                  Anrufen
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="scroll-reveal scroll-reveal-delay-2">
            <div className="bg-secondary rounded-2xl p-6 border border-border shadow-sm">
              <h3 className="text-lg font-bold text-foreground mb-5 flex items-center gap-2">
                <span aria-hidden="true">✉️</span>
                Nachricht senden
              </h3>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4" aria-live="polite">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p className="text-base font-bold text-foreground">Vielen Dank!</p>
                  <p className="text-sm text-muted-foreground mt-1">Ihre Nachricht wird vorbereitet.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-foreground mb-1.5">
                      Ihr Name <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Vor- und Nachname"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-white text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-foreground mb-1.5">
                      E-Mail-Adresse <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="ihre@email.de"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-white text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-nachricht" className="block text-sm font-semibold text-foreground mb-1.5">
                      Nachricht <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-nachricht"
                      required
                      rows={5}
                      value={formState.nachricht}
                      onChange={(e) => setFormState({ ...formState, nachricht: e.target.value })}
                      placeholder="Ihre Nachricht an Ahmed..."
                      className="w-full px-4 py-3 rounded-xl border border-input bg-white text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-gold text-primary-foreground px-6 py-3 rounded-xl font-bold text-base min-h-[44px] flex items-center justify-center gap-2 shadow-md"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    Nachricht senden
                  </button>

                  <p className="text-xs text-muted-foreground text-center">
                    Das Formular öffnet Ihren E-Mail-Client mit der vorbereiteten Nachricht.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}