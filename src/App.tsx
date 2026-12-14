import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Main from './pages/Main';
import About from './pages/About';
import Services from './pages/Services';
import Medical from './pages/Medical';
import Specialties from './pages/Specialties';
import Features from './pages/Features';
import HowWeWork from './pages/HowWeWork';
import Packages from './pages/Packages';
import Demo from './pages/Demo';
import FAQ from './pages/FAQ';
import Legal from './pages/Legal';
import BookCallModal from './components/BookCallModal';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <BookCallModal />
      <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/medical" element={<Medical />} />
          <Route path="/specialties" element={<Specialties />} />
          <Route path="/features" element={<Features />} />
          <Route path="/how-we-work" element={<HowWeWork />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/legal" element={<Legal />} />
        <Route path="*" element={<Main />} />
      </Routes>
    </BrowserRouter>
  );
}
