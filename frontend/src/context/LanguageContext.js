import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export const translations = {
  en: {
    // Header
    languageSwitcher: 'Language',
    
    // Hero Section
    heroTitle: 'Book Train Tickets Easily',
    heroSubtitle: 'Experience seamless travel across India',
    
    // Booking Form
    from: 'From',
    to: 'To',
    journeyDate: 'Journey Date',
    class: 'Class',
    searchTrains: 'Search Trains',
    selectStation: 'Select Station',
    selectClass: 'Select Class',
    
    // Classes
    '1A': '1st AC',
    '2A': '2nd AC',
    '3A': '3rd AC',
    'SL': 'Sleeper',
    'CC': 'Chair Car',
    'EC': 'Executive Chair Car',
    
    // Train Results
    available: 'Available',
    seats: 'Seats',
    viewDetails: 'View Details',
    bookNow: 'Book Now',
    duration: 'Duration',
    departure: 'Departure',
    arrival: 'Arrival',
    
    // Train Details
    routeDetails: 'Route Details',
    trainSchedule: 'Train Schedule',
    station: 'Station',
    arrivalTime: 'Arrival',
    departureTime: 'Departure',
    day: 'Day',
    
    // Seat Selection
    seatSelection: 'Seat Selection',
    passengerDetails: 'Passenger Details',
    passengerName: 'Passenger Name',
    age: 'Age',
    gender: 'Gender',
    male: 'Male',
    female: 'Female',
    other: 'Other',
    selectSeat: 'Select Seat',
    proceedToBook: 'Proceed to Book',
    
    // Booking Confirmation
    bookingConfirmed: 'Booking Confirmed!',
    pnrNumber: 'PNR Number',
    bookingId: 'Booking ID',
    trainNumber: 'Train Number',
    trainName: 'Train Name',
    passenger: 'Passenger',
    seatNumber: 'Seat Number',
    journeyDetails: 'Journey Details',
    bookingTime: 'Booking Time',
    status: 'Status',
    confirmed: 'CONFIRMED',
    downloadTicket: 'Download Ticket',
    bookAnother: 'Book Another Ticket',
    
    // Services Section
    servicesTitle: 'Have you not found the right one?',
    servicesSubtitle: 'Find a service suitable for you here',
    flights: 'Flights',
    hotels: 'Hotels',
    railDrishti: 'Rail Drishti',
    eCatering: 'E-Catering',
    bus: 'Bus',
    holidayPackages: 'Holiday Packages',
    touristTrain: 'Tourist Train',
    hillRailways: 'Hill Railways',
    charterTrain: 'Charter Train',
    gallery: 'Gallery',
    
    // Holiday Packages
    packagesTitle: 'Explore Holiday Packages',
    packagesSubtitle: 'Discover incredible destinations across India',
    explore: 'Explore',
    
    // Footer
    aboutUs: 'About Us',
    contactUs: 'Contact Us',
    termsConditions: 'Terms & Conditions',
    privacyPolicy: 'Privacy Policy',
    
    // Common
    close: 'Close',
    back: 'Back',
    next: 'Next',
    submit: 'Submit',
    cancel: 'Cancel',
  },
  hi: {
    // Header
    languageSwitcher: 'भाषा',
    
    // Hero Section
    heroTitle: 'आसानी से ट्रेन टिकट बुक करें',
    heroSubtitle: 'भारत भर में निर्बाध यात्रा का अनुभव करें',
    
    // Booking Form
    from: 'से',
    to: 'तक',
    journeyDate: 'यात्रा तिथि',
    class: 'श्रेणी',
    searchTrains: 'ट्रेनें खोजें',
    selectStation: 'स्टेशन चुनें',
    selectClass: 'श्रेणी चुनें',
    
    // Classes
    '1A': 'प्रथम AC',
    '2A': 'द्वितीय AC',
    '3A': 'तृतीय AC',
    'SL': 'स्लीपर',
    'CC': 'कुर्सी कार',
    'EC': 'कार्यकारी कुर्सी कार',
    
    // Train Results
    available: 'उपलब्ध',
    seats: 'सीटें',
    viewDetails: 'विवरण देखें',
    bookNow: 'अभी बुक करें',
    duration: 'अवधि',
    departure: 'प्रस्थान',
    arrival: 'आगमन',
    
    // Train Details
    routeDetails: 'मार्ग विवरण',
    trainSchedule: 'ट्रेन समय सारणी',
    station: 'स्टेशन',
    arrivalTime: 'आगमन',
    departureTime: 'प्रस्थान',
    day: 'दिन',
    
    // Seat Selection
    seatSelection: 'सीट चयन',
    passengerDetails: 'यात्री विवरण',
    passengerName: 'यात्री का नाम',
    age: 'आयु',
    gender: 'लिंग',
    male: 'पुरुष',
    female: 'महिला',
    other: 'अन्य',
    selectSeat: 'सीट चुनें',
    proceedToBook: 'बुक करने के लिए आगे बढ़ें',
    
    // Booking Confirmation
    bookingConfirmed: 'बुकिंग पुष्ट!',
    pnrNumber: 'PNR नंबर',
    bookingId: 'बुकिंग ID',
    trainNumber: 'ट्रेन नंबर',
    trainName: 'ट्रेन का नाम',
    passenger: 'यात्री',
    seatNumber: 'सीट नंबर',
    journeyDetails: 'यात्रा विवरण',
    bookingTime: 'बुकिंग समय',
    status: 'स्थिति',
    confirmed: 'पुष्ट',
    downloadTicket: 'टिकट डाउनलोड करें',
    bookAnother: 'एक और टिकट बुक करें',
    
    // Services Section
    servicesTitle: 'क्या आपको सही नहीं मिला?',
    servicesSubtitle: 'यहां अपने लिए उपयुक्त सेवा खोजें',
    flights: 'उड़ानें',
    hotels: 'होटल',
    railDrishti: 'रेल दृष्टि',
    eCatering: 'ई-केटरिंग',
    bus: 'बस',
    holidayPackages: 'छुट्टी पैकेज',
    touristTrain: 'पर्यटक ट्रेन',
    hillRailways: 'हिल रेलवे',
    charterTrain: 'चार्टर ट्रेन',
    gallery: 'गैलरी',
    
    // Holiday Packages
    packagesTitle: 'छुट्टी पैकेज देखें',
    packagesSubtitle: 'भारत भर में अविश्वसनीय गंतव्यों की खोज करें',
    explore: 'देखें',
    
    // Footer
    aboutUs: 'हमारे बारे में',
    contactUs: 'संपर्क करें',
    termsConditions: 'नियम और शर्तें',
    privacyPolicy: 'गोपनीयता नीति',
    
    // Common
    close: 'बंद करें',
    back: 'पीछे',
    next: 'अगला',
    submit: 'जमा करें',
    cancel: 'रद्द करें',
  },
  te: {
    // Header
    languageSwitcher: 'భాష',
    
    // Hero Section
    heroTitle: 'సులభంగా రైలు టిక్కెట్లు బుక్ చేయండి',
    heroSubtitle: 'భారతదేశం అంతటా అంతరాయం లేని ప్రయాణాన్ని అనుభవించండి',
    
    // Booking Form
    from: 'నుండి',
    to: 'వరకు',
    journeyDate: 'ప్రయాణ తేదీ',
    class: 'తరగతి',
    searchTrains: 'రైళ్లను వెతకండి',
    selectStation: 'స్టేషన్ ఎంచుకోండి',
    selectClass: 'తరగతి ఎంచుకోండి',
    
    // Classes
    '1A': '1వ AC',
    '2A': '2వ AC',
    '3A': '3వ AC',
    'SL': 'స్లీపర్',
    'CC': 'చైర్ కార్',
    'EC': 'ఎగ్జిక్యూటివ్ చైర్ కార్',
    
    // Train Results
    available: 'అందుబాటులో',
    seats: 'సీట్లు',
    viewDetails: 'వివరాలు చూడండి',
    bookNow: 'ఇప్పుడే బుక్ చేయండి',
    duration: 'వ్యవధి',
    departure: 'బయలుదేరడం',
    arrival: 'రాక',
    
    // Train Details
    routeDetails: 'మార్గ వివరాలు',
    trainSchedule: 'రైలు షెడ్యూల్',
    station: 'స్టేషన్',
    arrivalTime: 'రాక',
    departureTime: 'బయలుదేరడం',
    day: 'రోజు',
    
    // Seat Selection
    seatSelection: 'సీటు ఎంపిక',
    passengerDetails: 'ప్రయాణీకుల వివరాలు',
    passengerName: 'ప్రయాణీకుడి పేరు',
    age: 'వయస్సు',
    gender: 'లింగం',
    male: 'పురుషుడు',
    female: 'స్త్రీ',
    other: 'ఇతర',
    selectSeat: 'సీటు ఎంచుకోండి',
    proceedToBook: 'బుక్ చేయడానికి కొనసాగండి',
    
    // Booking Confirmation
    bookingConfirmed: 'బుకింగ్ ధృవీకరించబడింది!',
    pnrNumber: 'PNR నంబర్',
    bookingId: 'బుకింగ్ ID',
    trainNumber: 'రైలు నంబర్',
    trainName: 'రైలు పేరు',
    passenger: 'ప్రయాణికుడు',
    seatNumber: 'సీటు నంబర్',
    journeyDetails: 'ప్రయాణ వివరాలు',
    bookingTime: 'బుకింగ్ సమయం',
    status: 'స్థితి',
    confirmed: 'ధృవీకరించబడింది',
    downloadTicket: 'టిక్కెట్ డౌన్లోడ్ చేయండి',
    bookAnother: 'మరొక టిక్కెట్ బుక్ చేయండి',
    
    // Services Section
    servicesTitle: 'మీకు సరైనది దొరకలేదా?',
    servicesSubtitle: 'ఇక్కడ మీకు అనువైన సేవను కనుగొనండి',
    flights: 'విమానాలు',
    hotels: 'హోటళ్ళు',
    railDrishti: 'రైల్ దృష్టి',
    eCatering: 'ఇ-క్యాటరింగ్',
    bus: 'బస్సు',
    holidayPackages: 'హాలిడే ప్యాకేజీలు',
    touristTrain: 'టూరిస్ట్ రైలు',
    hillRailways: 'హిల్ రైల్వేలు',
    charterTrain: 'చార్టర్ రైలు',
    gallery: 'గ్యాలరీ',
    
    // Holiday Packages
    packagesTitle: 'హాలిడే ప్యాకేజీలను అన్వేషించండి',
    packagesSubtitle: 'భారతదేశం అంతటా అద్భుతమైన గమ్యస్థానాలను కనుగొనండి',
    explore: 'అన్వేషించండి',
    
    // Footer
    aboutUs: 'మా గురించి',
    contactUs: 'మమ్మల్ని సంప్రదించండి',
    termsConditions: 'నిబంధనలు & షరతులు',
    privacyPolicy: 'గోప్యతా విధానం',
    
    // Common
    close: 'మూసివేయి',
    back: 'వెనక్కి',
    next: 'తదుపరి',
    submit: 'సమర్పించు',
    cancel: 'రద్దు చేయి',
  }
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const t = (key) => {
    return translations[currentLanguage][key] || key;
  };

  const changeLanguage = (lang) => {
    if (translations[lang]) {
      setCurrentLanguage(lang);
    }
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};