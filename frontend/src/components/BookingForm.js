import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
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
import { Calendar } from './ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from './ui/popover';
import { format } from 'date-fns';
import { CalendarIcon, Search } from 'lucide-react';

const stations = [
  'New Delhi',
  'Mumbai Central',
  'Howrah',
  'Chennai Central',
  'Bangalore',
  'Hyderabad',
  'Kolkata',
  'Pune',
  'Ahmedabad',
  'Jaipur',
  'Lucknow',
  'Varanasi',
  'Bhopal',
  'Kalka',
  'Sealdah'
];

const classes = [
  { code: '1A', name: '1st AC' },
  { code: '2A', name: '2nd AC' },
  { code: '3A', name: '3rd AC' },
  { code: 'SL', name: 'Sleeper' },
  { code: 'CC', name: 'Chair Car' },
  { code: 'EC', name: 'Executive Chair Car' }
];

const BookingForm = ({ onSearch }) => {
  const { t } = useLanguage();
  const [fromStation, setFromStation] = useState('');
  const [toStation, setToStation] = useState('');
  const [date, setDate] = useState(null);
  const [selectedClass, setSelectedClass] = useState('');

  const handleSearch = () => {
    if (fromStation && toStation && date) {
      onSearch({
        from: fromStation,
        to: toStation,
        date: format(date, 'yyyy-MM-dd'),
        class: selectedClass
      });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-6 sm:p-10" data-testid="booking-form">
      <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] mb-8 text-center">
        {t('heroTitle')}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* From Station */}
        <div className="space-y-2">
          <Label htmlFor="from-station" className="text-[#0B1F3A] font-semibold text-base">
            {t('from')}
          </Label>
          <Select value={fromStation} onValueChange={setFromStation}>
            <SelectTrigger 
              id="from-station" 
              className="h-12 text-base border-2 border-slate-200 focus:border-[#3BAFDA]"
              data-testid="from-station-select"
            >
              <SelectValue placeholder={t('selectStation')} />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {stations.map((station) => (
                <SelectItem key={station} value={station} data-testid={`from-station-${station}`}>
                  {station}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* To Station */}
        <div className="space-y-2">
          <Label htmlFor="to-station" className="text-[#0B1F3A] font-semibold text-base">
            {t('to')}
          </Label>
          <Select value={toStation} onValueChange={setToStation}>
            <SelectTrigger 
              id="to-station" 
              className="h-12 text-base border-2 border-slate-200 focus:border-[#3BAFDA]"
              data-testid="to-station-select"
            >
              <SelectValue placeholder={t('selectStation')} />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {stations.map((station) => (
                <SelectItem key={station} value={station} data-testid={`to-station-${station}`}>
                  {station}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Journey Date */}
        <div className="space-y-2">
          <Label className="text-[#0B1F3A] font-semibold text-base">
            {t('journeyDate')}
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full h-12 justify-start text-left font-normal border-2 border-slate-200 hover:border-[#3BAFDA]"
                data-testid="date-picker-trigger"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, 'PPP') : <span>{t('journeyDate')}</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-white" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
                disabled={(date) => date < new Date()}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Class */}
        <div className="space-y-2">
          <Label htmlFor="train-class" className="text-[#0B1F3A] font-semibold text-base">
            {t('class')}
          </Label>
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger 
              id="train-class" 
              className="h-12 text-base border-2 border-slate-200 focus:border-[#3BAFDA]"
              data-testid="class-select"
            >
              <SelectValue placeholder={t('selectClass')} />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {classes.map((cls) => (
                <SelectItem key={cls.code} value={cls.code} data-testid={`class-${cls.code}`}>
                  {t(cls.code)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Search Button */}
      <Button 
        onClick={handleSearch}
        className="w-full h-14 text-lg font-bold bg-[#3BAFDA] hover:bg-[#2e9dc4] text-white rounded-xl shadow-lg"
        disabled={!fromStation || !toStation || !date}
        data-testid="search-trains-button"
      >
        <Search className="mr-2 h-5 w-5" />
        {t('searchTrains')}
      </Button>
    </div>
  );
};

export default BookingForm;