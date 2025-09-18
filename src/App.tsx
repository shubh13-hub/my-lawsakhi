import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Homepage from './pages/Homepage';
import AboutUs from './pages/AboutUs';
import Explore from './pages/Explore';
import WomensCorner from './pages/WomensCorner';
import ContactUs from './pages/ContactUs';
import SOSButton from './components/SOSButton';
import AIChatbot from "./pages/AIChatbot";


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/womens-corner" element={<WomensCorner />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/chatbot" element={<AIChatbot />} /> {/* Add this line */}
        </Routes>
        <SOSButton />
      </div>
    </Router>
  );
}

export default App;