import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Clock, ArrowRight } from 'lucide-react';

const HolidayPackageCard = ({ pkg, index }) => {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="package-card bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100"
      data-testid={`package-card-${pkg.id}`}
    >
      <div className="aspect-video w-full overflow-hidden">
        <img 
          src={pkg.image} 
          alt={pkg.destination}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-[#0B1F3A] mb-2">
          {pkg.destination}
        </h3>
        <p className="text-slate-600 mb-4 line-clamp-2">
          {pkg.description}
        </p>
        
        <div className="flex items-center gap-2 text-sm text-slate-600 mb-4">
          <Clock className="h-4 w-4" />
          <span>{pkg.duration}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-[#0B1F3A]">{pkg.price}</p>
          </div>
          <Button 
            className="bg-[#3BAFDA] hover:bg-[#2e9dc4] text-white gap-2"
            data-testid={`explore-package-${pkg.id}`}
          >
            {t('explore')}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default HolidayPackageCard;