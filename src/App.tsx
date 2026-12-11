import { Header } from './components/Header';
import { PricingSection } from './components/PricingSection';
import { CompareSection } from './components/CompareSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <PricingSection />
        <CompareSection />
        <FaqSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
