import { useEffect, useState } from 'react';
import Footer from './COMPONENTS/footer';
import Navbar from './COMPONENTS/navbar';
import CareersPage from './PAGES/CAREERS/careers_page';
import EventsPage from './PAGES/EVENTS/events_page';
import HomePage from './PAGES/HOME/home_page';
import OurJourneyPage from './PAGES/OUR_JOURNEY/our_journey_page';
import ProductTwoPage from './PAGES/PRODUCTS/product_two_page';
import ProductsPage from './PAGES/PRODUCTS/products_page';

const VALID_PAGES = new Set([
  'home',
  'our-journey',
  'products',
  'product-2',
  'events',
  'careers',
]);

function getPageFromHash() {
  const hash = window.location.hash.replace('#', '');
  return VALID_PAGES.has(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) {
        setActivePage('home');
        return;
      }
      if (VALID_PAGES.has(hash)) {
        setActivePage(hash);
        return;
      }
      const targetEl = document.getElementById(hash);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const handleNavigate = (page) => {
    const target = VALID_PAGES.has(page) ? page : 'home';
    if (target === activePage) return;
    window.location.hash = target;
    setActivePage(target);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'products':
        return <ProductsPage onNavigate={handleNavigate} />;
      case 'product-2':
        return <ProductTwoPage onNavigate={handleNavigate} />;
      case 'events':
        return <EventsPage onNavigate={handleNavigate} />;
      case 'careers':
        return <CareersPage />;
      case 'our-journey':
        return <OurJourneyPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div
      className={`app-shell ${
        activePage === 'product-2' ? 'app-shell--knotknex' : ''
      }`.trim()}
    >
      <Navbar activePage={activePage} onNavigate={handleNavigate} />
      <main>{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
