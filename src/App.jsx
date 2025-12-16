import React, { Suspense, lazy } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';

// Lazy load below-the-fold sections for better initial load performance
const Itineraries = lazy(() => import('./components/sections/Itineraries'));
const TunupaLegend = lazy(() => import('./components/sections/TunupaLegend'));
const PhotographersGuide = lazy(() => import('./components/sections/PhotographersGuide'));
const Seasonality = lazy(() => import('./components/sections/Seasonality'));
const Logistics = lazy(() => import('./components/sections/Logistics'));
const Trust = lazy(() => import('./components/sections/Trust'));
const Booking = lazy(() => import('./components/sections/Booking'));

// Minimal loading fallback
const SectionLoader = () => (
  <div style={{
    minHeight: '50vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-body)'
  }}>
    Cargando...
  </div>
);

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<SectionLoader />}>
          <Itineraries />
          <TunupaLegend />
          <PhotographersGuide />
          <Seasonality />
          <Logistics />
          <Trust />
          <Booking />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default App;
