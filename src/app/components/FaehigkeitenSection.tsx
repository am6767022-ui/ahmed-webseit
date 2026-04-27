'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const itSkills = [
  { name: 'Windows-Installation & Fehlerbehebung', level: 85 },
  { name: 'PC-Hardware (SSD, RAM, BIOS/UEFI)', level: 80 },
  { name: 'Netzwerktechnik (Router, Access Points, IP)', level: 75 },
  { name: 'MikroTik, pfSense, Ubiquiti', level: 65 },
  { name: 'Server, VPN, IT-Support', level: 60 },
  { name: 'Systemadministration', level: 55 },
];

const languages = [
  { name: 'Arabisch', level: 'Muttersprache', percent: 100, color: 'bg-green-500' },
  { name: 'Deutsch', level: 'B1 – Goethe-Zertifikat', percent: 65, color: 'bg-blue-500' },
  { name: 'Englisch', level: 'Grundkenntnisse', percent: 35, color: 'bg-purple-500' },
];

const softSkills = [
  { name: 'Technisches Interesse', icon: 'CpuChipIcon' as const },
  { name: 'Schnelle Auffassungsgabe', icon: 'BoltIcon' as const },
  { name: 'Zuverlässigkeit', icon: 'ShieldCheckIcon' as const },
  { name: 'Lernbereitschaft', icon: 'AcademicCapIcon' as const },
  { name: 'Teamarbeit', icon: 'UserGroupIcon' as const },
  { name: 'Geduld bei Fehlersuche', icon: 'MagnifyingGlassIcon' as const },
  { name: 'Problemlösungsfähigkeit', icon: 'WrenchScrewdriverIcon' as const },
  { name: 'Freundlicher Umgang', icon: 'FaceSmileIcon' as const },
  { name: 'Belastbarkeit', icon: 'FireIcon' as const },
  { name: 'Kommunikation', icon: 'ChatBubbleLeftRightIcon' as const },
];

export default function FaehigkeitenSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            // Animate skill bars
            entry.target.querySelectorAll('.skill-bar-fill').forEach((bar) => {
              setTimeout(() => bar.classList.add('animated'), 200);
            });
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    sectionRef.current?.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="faehigkeiten"
      ref={sectionRef}
      className="py-20 bg-white"
      aria-labelledby="faehigkeiten-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-14 scroll-reveal">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            Was ich mitbringe
          </span>
          <h2 id="faehigkeiten-heading" className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Fähigkeiten
          </h2>
          <div className="mt-3 w-16 h-1 bg-accent rounded-full mx-auto" aria-hidden="true" />
        </div>

        {/* BENTO GRID AUDIT:
            Array has 3 cards: [IT-Skills, Sprachkenntnisse, Persönliche Stärken]
            Row 1: [col-1: IT-Skills cs-1] [col-2: Sprachkenntnisse cs-1]
            Row 2: [col-1: Persönliche Stärken cs-2 full-width]
            Placed 3/3 cards ✓
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* col-1: IT-Skills */}
          <div className="scroll-reveal scroll-reveal-delay-1 bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center" aria-hidden="true">
                <Icon name="ComputerDesktopIcon" size={22} className="text-white" variant="outline" />
              </div>
              <h3 className="text-lg font-bold">IT-Kenntnisse</h3>
            </div>
            <div className="space-y-4">
              {itSkills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm text-white/90 font-medium">{skill.name}</span>
                    <span className="text-xs text-white/60 font-semibold">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-white/15 rounded-full overflow-hidden">
                    <div
                      className="skill-bar-fill h-full rounded-full bg-gradient-to-r from-accent to-yellow-300"
                      style={{ '--scale-target': skill.level / 100 } as React.CSSProperties}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* col-2: Sprachkenntnisse */}
          <div className="scroll-reveal scroll-reveal-delay-2 bg-secondary rounded-2xl p-6 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center" aria-hidden="true">
                <Icon name="LanguageIcon" size={22} className="text-accent" variant="outline" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Sprachkenntnisse</h3>
            </div>
            <div className="space-y-5">
              {languages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-foreground">{lang.name}</span>
                    <span className="text-xs text-muted-foreground font-medium px-2.5 py-1 bg-white rounded-full border border-border">
                      {lang.level}
                    </span>
                  </div>
                  <div className="h-2 bg-border rounded-full overflow-hidden">
                    <div
                      className={`skill-bar-fill h-full rounded-full ${lang.color}`}
                      style={{ '--scale-target': lang.percent / 100 } as React.CSSProperties}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Goethe Certificate highlight */}
            <div className="mt-6 p-4 bg-white rounded-xl border border-accent/20 shadow-sm">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-base" aria-hidden="true">🏆</span>
                <span className="text-sm font-bold text-foreground">Goethe-Zertifikat B1</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Modul Hören: <strong className="text-accent">92/100 Punkte</strong> · Geprüft am 15.11.2025 in Kairo
              </p>
            </div>
          </div>

          {/* col-1 col-span-2: Persönliche Stärken */}
          <div className="md:col-span-2 scroll-reveal scroll-reveal-delay-3 bg-gradient-to-br from-accent/5 to-accent/10 rounded-2xl p-6 border border-accent/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center" aria-hidden="true">
                <Icon name="StarIcon" size={22} className="text-accent" variant="outline" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Persönliche Stärken</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {softSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="bg-white rounded-xl p-4 border border-accent/15 text-center card-hover shadow-sm"
                >
                  <div className="flex justify-center mb-2" aria-hidden="true">
                    <Icon name={skill.icon} size={22} className="text-primary" variant="outline" />
                  </div>
                  <span className="text-xs font-semibold text-foreground leading-tight block">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}