import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AieCreationsPage from './pages/AieCreationsPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const isCreations = pathname === '/aie-creations';
    document.body.classList.toggle('creations-page', isCreations);
    return () => {
      document.body.classList.remove('creations-page');
    };
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/aie-creations" element={<AieCreationsPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </>
  );
}
