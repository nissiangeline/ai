import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Home from './pages/Home';
import FlightsPage from './pages/FlightsPage';
import HotelsPage from './pages/HotelsPage';
import ECateringPage from './pages/ECateringPage';
import GalleryPage from './pages/GalleryPage';
import GenericServicePage from './pages/GenericServicePage';
import { Bus, Eye, Train, Mountain, Calendar, Palmtree } from 'lucide-react';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/flights" element={<FlightsPage />} />
          <Route path="/hotels" element={<HotelsPage />} />
          <Route path="/e-catering" element={<ECateringPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route 
            path="/rail-drishti" 
            element={<GenericServicePage title="Rail Drishti" icon={Eye} description="Track your train in real-time" />} 
          />
          <Route 
            path="/bus" 
            element={<GenericServicePage title="Bus Booking" icon={Bus} description="Book bus tickets across India" />} 
          />
          <Route 
            path="/holiday-packages" 
            element={<GenericServicePage title="Holiday Packages" icon={Palmtree} description="Explore curated travel packages" />} 
          />
          <Route 
            path="/tourist-train" 
            element={<GenericServicePage title="Tourist Train" icon={Train} description="Experience luxury tourist train journeys" />} 
          />
          <Route 
            path="/hill-railways" 
            element={<GenericServicePage title="Hill Railways" icon={Mountain} description="Discover UNESCO heritage hill railways" />} 
          />
          <Route 
            path="/charter-train" 
            element={<GenericServicePage title="Charter Train" icon={Calendar} description="Book private charter trains for groups" />} 
          />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;