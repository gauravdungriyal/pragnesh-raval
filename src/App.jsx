import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';

function App() {
  // Smooth scroll implementation for all anchor links
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a');
      if (target && target.hash && target.origin === window.location.origin) {
        const element = document.querySelector(target.hash);
        if (element) {
          e.preventDefault();
          window.scrollTo({
            top: element.offsetTop,
            behavior: 'smooth'
          });
          // Update URL without jump
          window.history.pushState(null, null, target.hash);
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-accent-lavender/30 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Testimonials />
        <Booking />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
