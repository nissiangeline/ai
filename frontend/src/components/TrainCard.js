import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './ui/button';
import { Clock, MapPin, IndianRupee } from 'lucide-react';

const TrainCard = ({ train, onViewDetails, onBookNow }) => {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="train-card bg-white rounded-2xl p-6 border border-slate-100 shadow-md"
      data-testid={`train-card-${train.id}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Train Info */}
        <div className="lg:col-span-3">
          <h3 className="text-xl font-bold text-[#0B1F3A] mb-1">{train.train_name}</h3>
          <p className="text-sm text-slate-600">#{train.train_number}</p>
        </div>

        {/* Timing */}
        <div className="lg:col-span-4 flex items-center gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-[#0B1F3A]">{train.departure_time}</p>
            <p className="text-sm text-slate-600 flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {train.source}
            </p>
          </div>

          <div className="flex-1 flex flex-col items-center">
            <div className="w-full border-t-2 border-dashed border-slate-300 relative">
              <Clock className="h-4 w-4 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white text-slate-500" />
            </div>
            <p className="text-xs text-slate-600 mt-1">{train.duration}</p>
          </div>

          <div className="text-center">
            <p className="text-2xl font-bold text-[#0B1F3A]">{train.arrival_time}</p>
            <p className="text-sm text-slate-600 flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {train.destination}
            </p>
          </div>
        </div>

        {/* Classes & Availability */}
        <div className="lg:col-span-3">
          <div className="space-y-2">
            {train.classes.slice(0, 2).map((cls) => (
              <div key={cls.code} className="flex justify-between items-center text-sm">
                <span className="font-medium text-[#0B1F3A]">{t(cls.code)}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    cls.available_seats > 50 ? 'bg-green-100 text-green-700' :
                    cls.available_seats > 20 ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {cls.available_seats} {t('available')}
                  </span>
                  <span className="font-bold text-[#0B1F3A] flex items-center">
                    <IndianRupee className="h-3 w-3" />
                    {cls.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="lg:col-span-2 flex flex-col gap-2">
          <Button 
            onClick={() => onViewDetails(train)}
            variant="outline"
            className="w-full border-[#3BAFDA] text-[#3BAFDA] hover:bg-[#3BAFDA] hover:text-white"
            data-testid={`view-details-${train.id}`}
          >
            {t('viewDetails')}
          </Button>
          <Button 
            onClick={() => onBookNow(train)}
            className="w-full bg-[#3BAFDA] hover:bg-[#2e9dc4] text-white"
            data-testid={`book-now-${train.id}`}
          >
            {t('bookNow')}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default TrainCard;