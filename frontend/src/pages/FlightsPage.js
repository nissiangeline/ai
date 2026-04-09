import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Calendar } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { ArrowLeft, CalendarIcon, Search, Plane } from 'lucide-react';
import { format } from 'date-fns';

const FlightsPage = () => {
  const navigate = useNavigate();
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [date, setDate] = useState(null);

  const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Jaipur'];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button 
          onClick={() => navigate('/')}
          variant="outline"
          className="mb-6 gap-2"
          data-testid="back-to-home"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>

        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#3BAFDA] to-[#2e9dc4] rounded-full mb-4">
            <Plane className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-[#0B1F3A] mb-4">Flight Booking</h1>
          <p className="text-lg text-slate-600">Book domestic and international flights with ease</p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <Label className="text-[#0B1F3A] font-semibold text-base mb-2">From</Label>
              <Select value={fromCity} onValueChange={setFromCity}>
                <SelectTrigger className="h-12 border-2" data-testid="from-city-select">
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  {cities.map(city => <SelectItem key={city} value={city}>{city}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-[#0B1F3A] font-semibold text-base mb-2">To</Label>
              <Select value={toCity} onValueChange={setToCity}>
                <SelectTrigger className="h-12 border-2" data-testid="to-city-select">
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  {cities.map(city => <SelectItem key={city} value={city}>{city}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-[#0B1F3A] font-semibold text-base mb-2">Departure Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full h-12 justify-start border-2" data-testid="flight-date-picker">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, 'PPP') : 'Select date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-white" align="start">
                  <Calendar mode="single" selected={date} onSelect={setDate} disabled={(date) => date < new Date()} />
                </PopoverContent>
              </Popover>
            </div>

            <div>
              <Label className="text-[#0B1F3A] font-semibold text-base mb-2">Passengers</Label>
              <Input type="number" defaultValue="1" min="1" className="h-12 border-2" data-testid="passengers-input" />
            </div>
          </div>

          <Button className="w-full h-14 text-lg font-bold bg-[#3BAFDA] hover:bg-[#2e9dc4] gap-2" data-testid="search-flights">
            <Search className="h-5 w-5" />
            Search Flights
          </Button>
        </div>

        <div className="mt-12 text-center text-slate-600">
          <p>This is a demo page. Flight booking functionality coming soon.</p>
        </div>
      </div>
    </div>
  );
};

export default FlightsPage;