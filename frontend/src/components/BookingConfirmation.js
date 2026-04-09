import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { CheckCircle2, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const BookingConfirmation = ({ booking, open, onClose, onBookAnother }) => {
  const { t } = useLanguage();

  if (!booking) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-white" data-testid="booking-confirmation-modal">
        <DialogHeader>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <CheckCircle2 className="h-20 w-20 text-green-500 mb-4" />
            <DialogTitle className="text-3xl font-bold text-[#0B1F3A] text-center">
              {t('bookingConfirmed')}
            </DialogTitle>
          </motion.div>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          {/* PNR and Booking ID */}
          <div className="bg-gradient-to-br from-[#0B1F3A] to-[#1a3a5f] text-white rounded-xl p-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm opacity-80 mb-1">{t('pnrNumber')}</p>
                <p className="text-2xl font-bold">{booking.pnr}</p>
              </div>
              <div>
                <p className="text-sm opacity-80 mb-1">{t('status')}</p>
                <p className="text-xl font-bold text-green-400">{t('confirmed')}</p>
              </div>
            </div>
          </div>

          {/* Journey Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#0B1F3A]">{t('journeyDetails')}</h3>
            
            <div className="bg-[#F8FAFC] rounded-xl p-6 space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-600">{t('trainNumber')}</p>
                  <p className="font-bold text-[#0B1F3A]">{booking.train_number}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">{t('trainName')}</p>
                  <p className="font-bold text-[#0B1F3A]">{booking.train_name}</p>
                </div>
              </div>

              <div className="border-t pt-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-600">{t('passenger')}</p>
                    <p className="font-bold text-[#0B1F3A]">{booking.passenger_name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">{t('class')}</p>
                    <p className="font-bold text-[#0B1F3A]">{t(booking.class_code)}</p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-3">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-slate-600">{t('from')}</p>
                    <p className="font-bold text-[#0B1F3A]">{booking.from_station}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">{t('to')}</p>
                    <p className="font-bold text-[#0B1F3A]">{booking.to_station}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">{t('seatNumber')}</p>
                    <p className="font-bold text-[#0B1F3A]">{booking.seat_number}</p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-3">
                <p className="text-sm text-slate-600">{t('journeyDate')}</p>
                <p className="font-bold text-[#0B1F3A]">{booking.journey_date}</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button 
              variant="outline"
              className="flex-1 h-12 gap-2 border-2 border-[#0B1F3A] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white"
              data-testid="download-ticket"
            >
              <Download className="h-4 w-4" />
              {t('downloadTicket')}
            </Button>
            <Button 
              onClick={() => {
                onClose();
                onBookAnother();
              }}
              className="flex-1 h-12 bg-[#3BAFDA] hover:bg-[#2e9dc4] text-white font-bold"
              data-testid="book-another-ticket"
            >
              {t('bookAnother')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookingConfirmation;