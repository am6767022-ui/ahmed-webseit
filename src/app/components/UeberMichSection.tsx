'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function UeberMichSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    const elements = sectionRef?.current?.querySelectorAll('.scroll-reveal');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  const highlights = [
    { icon: '🌍', label: 'Herkunft', value: 'Ägypten' },
    { icon: '📍', label: 'Wohnort', value: 'Kühlungsborn, MV' },
    { icon: '🎂', label: 'Geburtsjahr', value: '2003' },
    { icon: '💻', label: 'Berufsziel', value: 'Fachinformatiker' },
  ];

  return (
    <section
      id="ueber-mich"
      ref={sectionRef}
      className="py-20 bg-secondary"
      aria-labelledby="ueber-mich-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-14 scroll-reveal">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            Wer bin ich?
          </span>
          <h2 id="ueber-mich-heading" className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Über mich
          </h2>
          <div className="mt-3 w-16 h-1 bg-accent rounded-full mx-auto" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Photo + Highlights */}
          <div className="scroll-reveal scroll-reveal-delay-1">
            <div className="relative mb-8">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto rounded-2xl overflow-hidden shadow-xl border-4 border-white ring-2 ring-accent/20">
                <AppImage
                  src="/assets/images/ChatGPT_Image_Apr_25__2026__01_12_44_AM-1777232545846.png"
                  alt="Ahmed Mohamed Nagiup – Bewerbungsfoto"
                  fill
                  sizes="224px"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute -bottom-3 -right-3 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 bg-accent text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                Verfügbar ab sofort
              </div>
            </div>

            {/* Highlight cards */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {highlights?.map((item) => (
                <div
                  key={item?.label}
                  className="bg-white rounded-xl p-4 shadow-sm border border-border card-hover"
                >
                  <div className="text-2xl mb-1" aria-hidden="true">{item?.icon}</div>
                  <div className="text-xs text-muted-foreground font-medium">{item?.label}</div>
                  <div className="text-sm font-bold text-foreground mt-0.5">{item?.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Text content */}
          <div className="scroll-reveal scroll-reveal-delay-2 space-y-5">
            <p className="text-base text-muted-foreground leading-relaxed">
              Mein Name ist <strong className="text-foreground">Ahmed Mohamed Nagiup</strong>, ich bin 23 Jahre alt und lebe derzeit in Ostseebad Kühlungsborn, Mecklenburg-Vorpommern. Ich stamme aus Ägypten, wo ich im Jahr 2021 meinen Schulabschluss (Thanaweya Amma) erfolgreich absolviert habe. Die beglaubigte Übersetzung meines Zeugnisses liegt vor, und die Anerkennung in Mecklenburg-Vorpommern wird beantragt.
            </p>

            <p className="text-base text-muted-foreground leading-relaxed">
              Seit meiner Ankunft in Deutschland habe ich das <strong className="text-foreground">Berufsvorbereitungsjahr (BVJA)</strong> am Regionalen Beruflichen Bildungszentrum Neubrandenburg GeSoTec erfolgreich abgeschlossen und mein Deutsch auf das Niveau <strong className="text-foreground">B1 (Goethe-Zertifikat)</strong> verbessert. Derzeit absolviere ich eine Ausbildung als Koch bei den Kühn Hotelbetrieben OHG in Kühlungsborn.
            </p>

            <p className="text-base text-muted-foreground leading-relaxed">
              Meine eigentliche Leidenschaft gilt jedoch der <strong className="text-foreground">Informationstechnologie</strong>. In meiner Freizeit beschäftige ich mich intensiv mit Windows-Installationen, PC-Hardware, Netzwerktechnik sowie mit Systemen wie MikroTik, pfSense und Ubiquiti. Ich bin in der Lage, Router zu konfigurieren, IP-Adressen und Portfreigaben einzurichten sowie Fehler eigenständig zu diagnostizieren und zu beheben.
            </p>

            <p className="text-base text-muted-foreground leading-relaxed">
              Mein Ziel ist es, eine <strong className="text-foreground">Ausbildung als Fachinformatiker für Systemintegration</strong> oder als IT-Systemelektroniker zu beginnen, um mein praktisches Wissen professionell weiterzuentwickeln. Ich bin zuverlässig, lernbereit und teamfähig – Eigenschaften, die mir meine Ausbilder und Vorgesetzten stets bestätigt haben.
            </p>

            {/* Language pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                { lang: 'Arabisch', level: 'Muttersprache', color: 'bg-green-50 border-green-200 text-green-800' },
                { lang: 'Deutsch', level: 'B1 – Goethe', color: 'bg-blue-50 border-blue-200 text-blue-800' },
                { lang: 'Englisch', level: 'Grundkenntnisse', color: 'bg-purple-50 border-purple-200 text-purple-800' },
              ]?.map((l) => (
                <span
                  key={l?.lang}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${l?.color}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" aria-hidden="true" />
                  {l?.lang}: {l?.level}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}