import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Branding from './pages/Branding';
import Podcast from './pages/Podcast';
import Awards from './pages/Awards';
import Journal from './pages/Journal';
import BrandingInstitutional from './pages/BrandingInstitutional';
import AwardsEvents from './pages/AwardsEvents';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="App">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/branding" element={<Branding />} />
          <Route path="/podcast" element={<Podcast />} />
          <Route path="/awards" element={<Awards />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/branding/institutional" element={<BrandingInstitutional />} />
          <Route path="/awards/events" element={<AwardsEvents />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <div className="footer-transition" />
      <Footer />
    </div>
  );
}

export default App;
