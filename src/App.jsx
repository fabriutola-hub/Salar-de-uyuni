import React from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Itineraries from './components/sections/Itineraries';
import TunupaLegend from './components/sections/TunupaLegend';
import PhotographersGuide from './components/sections/PhotographersGuide';
import Seasonality from './components/sections/Seasonality';
import Logistics from './components/sections/Logistics';
import Trust from './components/sections/Trust';
import Booking from './components/sections/Booking';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Itineraries />
        <TunupaLegend />
        <PhotographersGuide />
        <Seasonality />
        <Logistics />
        <Trust />
        <Booking />
      </main>
      <Footer />
    </>
  );
}

export default App;
