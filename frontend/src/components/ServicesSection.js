import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Plane, 
  Hotel, 
  Eye, 
  UtensilsCrossed, 
  Bus, 
  Palmtree, 
  Train, 
  Mountain, 
  Calendar, 
  Camera 
} from 'lucide-react';

const services = [
  { key: 'flights', icon: Plane, path: '/flights' },
  { key: 'hotels', icon: Hotel, path: '/hotels' },
  { key: 'railDrishti', icon: Eye, path: '/rail-drishti' },
  { key: 'eCatering', icon: UtensilsCrossed, path: '/e-catering' },
  { key: 'bus', icon: Bus, path: '/bus' },
  { key: 'holidayPackages', icon: Palmtree, path: '/holiday-packages' },
  { key: 'touristTrain', icon: Train, path: '/tourist-train' },
  { key: 'hillRailways', icon: Mountain, path: '/hill-railways' },
  { key: 'charterTrain', icon: Calendar, path: '/charter-train' },
  { key: 'gallery', icon: Camera, path: '/gallery' }
];

const ServicesSection = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-white" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-4">
            {t('servicesTitle')}
          </h2>
          <p className="text-lg text-slate-600">
            {t('servicesSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => navigate(service.path)}
                className="service-icon flex flex-col items-center justify-center p-6 bg-white rounded-2xl border-2 border-slate-100 hover:border-[#3BAFDA] cursor-pointer shadow-sm hover:shadow-xl"
                data-testid={`service-${service.key}`}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#3BAFDA] to-[#2e9dc4] rounded-full flex items-center justify-center mb-4">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <p className="text-sm font-bold text-[#0B1F3A] text-center leading-tight">
                  {t(service.key)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;