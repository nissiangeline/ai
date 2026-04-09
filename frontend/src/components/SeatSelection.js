import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

const SeatSelection = ({ train, trainClass, open, onClose, onConfirm, journeyDetails }) => {
  const { t } = useLanguage();
  const [passengerName, setPassengerName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [selectedSeat, setSelectedSeat] = useState('');

  if (!train || !trainClass) return null;

  // Generate mock seats
  const seats = [];
  const seatPrefix = trainClass.code === '1A' || trainClass.code === '2A' || trainClass.code === '3A' ? 'A' : 'S';
  for (let i = 1; i <= Math.min(trainClass.available_seats, 30); i++) {
    seats.push(`${seatPrefix}${i}`);
  }

  const handleConfirm = () => {
    if (passengerName && age && gender && selectedSeat) {
      onConfirm({
        passengerName,
        age: parseInt(age),
        gender,
        seatNumber: selectedSeat,
        classCode: trainClass.code
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white" data-testid="seat-selection-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#0B1F3A]">
            {t('seatSelection')}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Train Info */}
          <div className="bg-[#F8FAFC] rounded-xl p-4">
            <h3 className="font-bold text-[#0B1F3A] text-lg mb-2">
              {train.train_name} (#{train.train_number})
            </h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <p><span className="text-slate-600">{t('from')}:</span> <span className="font-semibold">{journeyDetails.from}</span></p>
              <p><span className="text-slate-600">{t('to')}:</span> <span className="font-semibold">{journeyDetails.to}</span></p>
              <p><span className="text-slate-600">{t('journeyDate')}:</span> <span className="font-semibold">{journeyDetails.date}</span></p>
              <p><span className="text-slate-600">{t('class')}:</span> <span className="font-semibold">{t(trainClass.code)}</span></p>
            </div>
          </div>

          {/* Passenger Details */}
          <div>
            <h3 className="text-lg font-bold text-[#0B1F3A] mb-4">{t('passengerDetails')}</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="passenger-name" className="text-[#0B1F3A] font-semibold">
                  {t('passengerName')}
                </Label>
                <Input
                  id="passenger-name"
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  className="mt-1 h-11 border-2 border-slate-200 focus:border-[#3BAFDA]"
                  placeholder="Enter full name"
                  data-testid="passenger-name-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="age" className="text-[#0B1F3A] font-semibold">
                    {t('age')}
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="mt-1 h-11 border-2 border-slate-200 focus:border-[#3BAFDA]"
                    placeholder="Age"
                    min="1"
                    max="120"
                    data-testid="age-input"
                  />
                </div>

                <div>
                  <Label htmlFor="gender" className="text-[#0B1F3A] font-semibold">
                    {t('gender')}
                  </Label>
                  <Select value={gender} onValueChange={setGender}>
                    <SelectTrigger 
                      id="gender" 
                      className="mt-1 h-11 border-2 border-slate-200 focus:border-[#3BAFDA]"
                      data-testid="gender-select"
                    >
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectItem value="male">{t('male')}</SelectItem>
                      <SelectItem value="female">{t('female')}</SelectItem>
                      <SelectItem value="other">{t('other')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Seat Selection */}
          <div>
            <h3 className="text-lg font-bold text-[#0B1F3A] mb-4">{t('selectSeat')}</h3>
            <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 gap-2">
              {seats.map((seat) => (
                <button
                  key={seat}
                  onClick={() => setSelectedSeat(seat)}
                  className={`h-12 rounded-lg border-2 font-semibold transition-all ${
                    selectedSeat === seat
                      ? 'bg-[#3BAFDA] border-[#3BAFDA] text-white'
                      : 'bg-white border-slate-200 text-[#0B1F3A] hover:border-[#3BAFDA]'
                  }`}
                  data-testid={`seat-${seat}`}
                >
                  {seat}
                </button>
              ))}
            </div>
          </div>

          {/* Confirm Button */}
          <div className="flex gap-3">
            <Button 
              variant="outline"
              onClick={onClose}
              className="flex-1 h-12 text-base border-2"
              data-testid="cancel-booking"
            >
              {t('cancel')}
            </Button>
            <Button 
              onClick={handleConfirm}
              disabled={!passengerName || !age || !gender || !selectedSeat}
              className="flex-1 h-12 text-base font-bold bg-[#3BAFDA] hover:bg-[#2e9dc4] text-white"
              data-testid="confirm-booking"
            >
              {t('proceedToBook')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SeatSelection;