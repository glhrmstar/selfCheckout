import { useRef } from 'react';
import { useStackedPanels } from './hooks/useStackedPanels';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { VisualSection } from './components/VisualSection';
import { PlansSection } from './components/PlansSection';
import { StatementSection } from './components/StatementSection';
import { CalculatorSection } from './components/CalculatorSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { CompareSection } from './components/CompareSection';
import { FaqSection } from './components/FaqSection';
import { MarqueeSection } from './components/MarqueeSection';
import { CtaSection } from './components/CtaSection';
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
        <VisualSection />
        <PlansSection />
        <StatementSection />
        <CalculatorSection />
        <HowItWorksSection />
        <CompareSection />
        <FaqSection />
        {/* Faixa em loop + CTA final dividem exatamente uma tela (100dvh). */}
        <div className="closing">
          <MarqueeSection />
          <CtaSection />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
