import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import DetailedServices from './components/DetailedServices';
import OtherServices from './components/OtherServices';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';
import ServicePage from './components/ServicePage';

// Scroll to top on route change component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HomePage = () => (
  <>
    <div id="home"><Hero /></div>
    <div id="about"><About /></div>
    <div id="services"><Services /></div>
    <DetailedServices />
    <div id="process"><Process /></div>
    <OtherServices />
    <Testimonials />
    <CTABanner />
    <div id="booking"><Booking /></div>
  </>
);

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen font-sans selection:bg-accent-lavender/30 selection:text-primary">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/service/:id" element={<ServicePage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
