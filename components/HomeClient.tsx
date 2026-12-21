'use client';

import { useState, useCallback } from 'react';
import { LanguageProvider } from '@/context/LanguageContext';
import SmoothScroll from '@/components/SmoothScroll';
import Preloader from '@/components/Preloader';
import CustomCursor from '@/components/CustomCursor';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Approach from '@/components/Approach';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Statement from '@/components/Statement';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomeClient() {
  const [, setPreloaderDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <LanguageProvider>
      <Preloader onComplete={handlePreloaderComplete} />
      <SmoothScroll>
        <CustomCursor />
        <div className="site-wrapper">
          <Navigation />
          <main>
            <Hero />
            <Marquee />
            <About />
            <Approach />
            <Services />
            <Projects />
            <Statement />
            <FAQ />
            <CTA />
            <Contact />
          </main>
          <Footer />
        </div>
      </SmoothScroll>
    </LanguageProvider>
  );
}
