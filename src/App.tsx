import { useRef } from 'react';
import { useStackedPanels } from './hooks/useStackedPanels';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PlansSection } from './components/PlansSection';
import { StatementSection } from './components/StatementSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { CompareSection } from './components/CompareSection';
import { FaqSection } from './components/FaqSection';
import { VisualSection } from './components/VisualSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  const mainRef = useRef<HTMLElement>(null);
  useStackedPanels(mainRef);

  return (
    <>
      <Header />
      <main ref={mainRef}>
        <HeroSection />
        <PlansSection />
        <CompareSection />
        <StatementSection />
        <HowItWorksSection />
        <FaqSection />
        <VisualSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
