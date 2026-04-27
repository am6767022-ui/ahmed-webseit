import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo + Name */}
          <div className="flex items-center gap-2">
            <AppLogo size={28} />
            <span className="font-semibold text-sm text-foreground">Ahmed Mohamed Nagiup</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a
              href="mailto:am6767022@gmail.com"
              className="hover:text-foreground transition-colors font-medium"
            >
              am6767022@gmail.com
            </a>
            <a
              href="tel:+4917645081104"
              className="hover:text-foreground transition-colors font-medium"
            >
              017645081104
            </a>
            <a
              href="#dokumente"
              onClick={(e) => {
                e?.preventDefault();
                document.getElementById('dokumente')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-foreground transition-colors font-medium"
            >
              Dokumente
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © 2026 Ahmed Mohamed Nagiup
          </p>
        </div>
      </div>
    </footer>
  );
}