import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
import axios from 'axios';
import Header from '../components/Header';
import BookingForm from '../components/BookingForm';
import TrainCard from '../components/TrainCard';
import TrainDetails from '../components/TrainDetails';
import SeatSelection from '../components/SeatSelection';
import BookingConfirmation from '../components/BookingConfirmation';
import ServicesSection from '../components/ServicesSection';
import HolidayPackageCard from '../components/HolidayPackageCard';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const { t } = useLanguage();
  const [trains, setTrains] = useState([]);
  const [packages, setPackages] = useState([]);
  const [searchParams, setSearchParams] = useState(null);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [showTrainDetails, setShowTrainDetails] = useState(false);
  const [showSeatSelection, setShowSeatSelection] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [showBookingConfirmation, setShowBookingConfirmation] = useState(false);
  const [bookingData, setBookingData] = useState(null);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const response = await axios.get(`${API}/packages`);
      setPackages(response.data);
    } catch (error) {
      console.error('Error fetching packages:', error);
    }
  };

  const handleSearch = async (params) => {
    setSearchParams(params);
    try {
      const response = await axios.get(`${API}/trains`, {
        params: {
          from_station: params.from,
          to_station: params.to,
          travel_date: params.date,
          train_class: params.class
        }
      });
      setTrains(response.data);
      
      // Scroll to results
      setTimeout(() => {
        document.getElementById('train-results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      console.error('Error searching trains:', error);
    }
  };

  const handleViewDetails = (train) => {
    setSelectedTrain(train);
    setShowTrainDetails(true);
  };

  const handleBookNow = (train, trainClass = null) => {
    setSelectedTrain(train);
    // If class not specified, use first available class
    setSelectedClass(trainClass || train.classes[0]);
    setShowSeatSelection(true);
  };

  const handleBookingConfirm = async (passengerData) => {
    try {
      const response = await axios.post(`${API}/bookings`, {
        train_id: selectedTrain.id,
        passenger_name: passengerData.passengerName,
        age: passengerData.age,
        gender: passengerData.gender,
        class_code: passengerData.classCode,
        seat_number: passengerData.seatNumber,
        from_station: searchParams.from,
        to_station: searchParams.to,
        journey_date: searchParams.date
      });
      
      setBookingData(response.data);
      setShowSeatSelection(false);
      setShowBookingConfirmation(true);
    } catch (error) {
      console.error('Error creating booking:', error);
    }
  };

  const handleBookAnother = () => {
    setTrains([]);
    setSearchParams(null);
    setBookingData(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />

      {/* Hero Section */}
      <section className="hero-bg relative min-h-[600px] flex items-center justify-center py-20 bg-gradient-to-br from-[#F8FAFC] via-white to-[#E8F4F8]">
        {/* Floating Shapes */}
        <div className="floating-shape" />
        <div className="floating-shape" />
        <div className="floating-shape" />

        {/* Background Train Image */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1760572938662-adffc9db226c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBoaWdoJTIwc3BlZWQlMjBwYXNzZW5nZXIlMjB0cmFpbnxlbnwwfHx8fDE3NzU3MTc2MTZ8MA&ixlib=rb-4.1.0&q=85"
            alt="Train"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Booking Form */}
        <div className="relative z-10 w-full px-4">
          <BookingForm onSearch={handleSearch} />
        </div>
      </section>

      {/* Train Results */}
      {trains.length > 0 && (
        <section id="train-results" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-[#0B1F3A] mb-8">
              {trains.length} {trains.length === 1 ? 'Train' : 'Trains'} Found
            </h2>
            <div className="space-y-4">
              {trains.map((train) => (
                <TrainCard
                  key={train.id}
                  train={train}
                  onViewDetails={handleViewDetails}
                  onBookNow={handleBookNow}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services Section */}
      <ServicesSection />

      {/* Holiday Packages */}
      <section className="py-20 bg-[#F8FAFC]" data-testid="holiday-packages-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-4">
              {t('packagesTitle')}
            </h2>
            <p className="text-lg text-slate-600">
              {t('packagesSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <HolidayPackageCard key={pkg.id} pkg={pkg} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B1F3A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">IRCTC</h3>
              <p className="text-sm text-white/80">
                Indian Railway Catering and Tourism Corporation
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">{t('aboutUs')}</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-[#3BAFDA]">{t('contactUs')}</a></li>
                <li><a href="#" className="hover:text-[#3BAFDA]">{t('termsConditions')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Services</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-[#3BAFDA]">{t('flights')}</a></li>
                <li><a href="#" className="hover:text-[#3BAFDA]">{t('hotels')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">{t('privacyPolicy')}</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-[#3BAFDA]">Refund Policy</a></li>
                <li><a href="#" className="hover:text-[#3BAFDA]">Help</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/60">
            © 2026 IRCTC. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Modals */}
      <TrainDetails
        train={selectedTrain}
        open={showTrainDetails}
        onClose={() => setShowTrainDetails(false)}
        onBookNow={handleBookNow}
      />

      <SeatSelection
        train={selectedTrain}
        trainClass={selectedClass}
        open={showSeatSelection}
        onClose={() => setShowSeatSelection(false)}
        onConfirm={handleBookingConfirm}
        journeyDetails={searchParams}
      />

      <BookingConfirmation
        booking={bookingData}
        open={showBookingConfirmation}
        onClose={() => setShowBookingConfirmation(false)}
        onBookAnother={handleBookAnother}
      />
    </div>
  );
};

export default Home;