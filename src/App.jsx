import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopAppBar from './components/TopAppBar';
import BottomNavBar from './components/BottomNavBar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Reserve from './pages/Reserve';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import OurStory from './pages/OurStory';
import Feedback from './pages/Feedback';

function App() {
  return (
    <Router>
      <div className="bg-background text-on-background min-h-screen pb-[80px] md:pb-0 overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
        <TopAppBar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reserve" element={<Reserve />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/feedback" element={<Feedback />} />
        </Routes>
        
        <BottomNavBar />
      </div>
    </Router>
  );
}

export default App;
