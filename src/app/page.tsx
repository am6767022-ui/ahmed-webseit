'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import UeberMichSection from '@/app/components/UeberMichSection';
import BerufserfahrungSection from '@/app/components/BerufserfahrungSection';
import AusbildungSection from '@/app/components/AusbildungSection';
import FaehigkeitenSection from '@/app/components/FaehigkeitenSection';
import DokumenteSection from '@/app/components/DokumenteSection';
import KontaktSection from '@/app/components/KontaktSection';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <UeberMichSection />
        <BerufserfahrungSection />
        <AusbildungSection />
        <FaehigkeitenSection />
        <DokumenteSection />
        <KontaktSection />
      </main>
      <Footer />
    </>
  );
}