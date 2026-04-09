import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { MapPin, Clock, Calendar } from 'lucide-react';

const TrainDetails = ({ train, open, onClose, onBookNow }) => {
  const { t } = useLanguage();

  if (!train) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white" data-testid="train-details-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#0B1F3A]">
            {train.train_name} (#{train.train_number})
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Journey Overview */}
          <div className="bg-[#F8FAFC] rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">{t('departure')}</p>
                <p className="text-3xl font-bold text-[#0B1F3A]">{train.departure_time}</p>
                <p className="text-base text-slate-700 mt-1 flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {train.source}
                </p>
              </div>

              <div className="text-center px-6">
                <Clock className="h-8 w-8 mx-auto text-[#3BAFDA] mb-2" />
                <p className="text-lg font-semibold text-slate-700">{train.duration}</p>
              </div>

              <div>
                <p className="text-sm text-slate-600 mb-1">{t('arrival')}</p>
                <p className="text-3xl font-bold text-[#0B1F3A]">{train.arrival_time}</p>
                <p className="text-base text-slate-700 mt-1 flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {train.destination}
                </p>
              </div>
            </div>
          </div>

          {/* Route Timeline */}
          <div>
            <h3 className="text-xl font-bold text-[#0B1F3A] mb-4">{t('routeDetails')}</h3>
            <div className="space-y-4">
              {train.route.map((station, index) => (
                <div key={index} className="flex items-start gap-4" data-testid={`route-station-${index}`}>
                  {/* Timeline */}
                  <div className="flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full ${
                      index === 0 || index === train.route.length - 1 
                        ? 'bg-[#3BAFDA]' 
                        : 'bg-slate-300'
                    }`} />
                    {index < train.route.length - 1 && (
                      <div className="w-0.5 h-16 bg-slate-200" />
                    )}
                  </div>

                  {/* Station Info */}
                  <div className="flex-1 pt-0">
                    <h4 className="font-bold text-[#0B1F3A] text-lg">{station.name}</h4>
                    <p className="text-sm text-slate-600">{station.code}</p>
                    <div className="flex gap-6 mt-2 text-sm">
                      {station.arrival_time && (
                        <div>
                          <span className="text-slate-600">{t('arrivalTime')}: </span>
                          <span className="font-semibold text-[#0B1F3A]">{station.arrival_time}</span>
                        </div>
                      )}
                      {station.departure_time && (
                        <div>
                          <span className="text-slate-600">{t('departureTime')}: </span>
                          <span className="font-semibold text-[#0B1F3A]">{station.departure_time}</span>
                        </div>
                      )}
                      <div>
                        <span className="text-slate-600">{t('day')} </span>
                        <span className="font-semibold text-[#0B1F3A]">{station.day}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Available Classes */}
          <div>
            <h3 className="text-xl font-bold text-[#0B1F3A] mb-4">{t('class')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {train.classes.map((cls) => (
                <div 
                  key={cls.code} 
                  className="flex justify-between items-center p-4 bg-[#F8FAFC] rounded-lg border border-slate-200"
                >
                  <div>
                    <p className="font-bold text-[#0B1F3A]">{t(cls.code)}</p>
                    <p className="text-sm text-slate-600">{cls.available_seats} {t('seats')} {t('available')}</p>
                  </div>
                  <p className="text-xl font-bold text-[#0B1F3A]">₹{cls.price}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Book Now Button */}
          <Button 
            onClick={() => {
              onClose();
              onBookNow(train);
            }}
            className="w-full h-12 text-lg font-bold bg-[#3BAFDA] hover:bg-[#2e9dc4] text-white"
            data-testid="book-from-details"
          >
            {t('bookNow')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TrainDetails;