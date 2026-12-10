import {useEffect, useState} from 'react';
import {Routes, Route, useLocation} from 'react-router';
import {Layout} from './components/Layout';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {PracticeAreasPage} from './pages/PracticeAreasPage';
import {TeamPage} from './pages/TeamPage';
import {ResourcesPage} from './pages/ResourcesPage';
import {AppointmentsPage} from './pages/AppointmentsPage';
import {ContactPage} from './pages/ContactPage';

function ScrollToTop() {
  const {pathname, hash} = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''));
      if (el) {
        el.scrollIntoView({behavior: 'smooth'});
        return;
      }
    }
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [quotaBannerVisible, setQuotaBannerVisible] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setQuotaBannerVisible(true);
    };

    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  return (
    <>
      <ScrollToTop />
      <Layout quotaBannerVisible={quotaBannerVisible}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/practice-areas" element={<PracticeAreasPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </>
  );
}
