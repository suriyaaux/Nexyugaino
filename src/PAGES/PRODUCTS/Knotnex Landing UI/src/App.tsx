import { useState } from 'react';
import { AuthActionModal } from './components/AuthActionModal';
import { CommunityImpact } from './components/CommunityImpact';
import { Ecosystem } from './components/Ecosystem';
import { FAQSection } from './components/FAQSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { ForOrganisations } from './components/ForOrganisations';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PlatformFeatures } from './components/PlatformFeatures';
import { Purpose } from './components/Purpose';
import { ModalIntent } from './data/content';

export function App() {
  const [modalIntent, setModalIntent] = useState<ModalIntent>(null);

  return (
    <div className="app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar onOpenModal={(intent) => setModalIntent(intent)} />

      <main id="main-content" tabIndex={-1}>
        <Hero onOpenModal={(intent) => setModalIntent(intent)} />
        <Purpose onOpenModal={(intent) => setModalIntent(intent)} />
        <PlatformFeatures onOpenModal={(intent) => setModalIntent(intent)} />
        <Ecosystem />
        <ForOrganisations onOpenModal={(intent) => setModalIntent(intent)} />
        <CommunityImpact onOpenModal={(intent) => setModalIntent(intent)} />
        <FAQSection onOpenModal={(intent) => setModalIntent(intent)} />
        <FinalCTA onOpenModal={(intent) => setModalIntent(intent)} />
      </main>

      <Footer />

      <AuthActionModal
        intent={modalIntent}
        onChangeIntent={(intent) => setModalIntent(intent)}
        onClose={() => setModalIntent(null)}
      />
    </div>
  );
}

export default App;
