import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Calendar } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { ArrowLeft, CalendarIcon, Search, Hotel } from 'lucide-react';
import { format } from 'date-fns';

const HotelsPage = () => {
  const navigate = useNavigate();
  const [city, setCity] = useState('');
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);

  const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Goa', 'Jaipur', 'Agra'];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button onClick={() => navigate('/')} variant="outline" className="mb-6 gap-2" data-testid="back-to-home">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>

        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#3BAFDA] to-[#2e9dc4] rounded-full mb-4">
            <Hotel className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-[#0B1F3A] mb-4">Hotel Booking</h1>
          <p className="text-lg text-slate-600">Find and book hotels across India</p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="md:col-span-2">
              <Label className="text-[#0B1F3A] font-semibold text-base mb-2">City</Label>
              <Select value={city} onValueChange={setCity}>
                <SelectTrigger className="h-12 border-2" data-testid="city-select">
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  {cities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-[#0B1F3A] font-semibold text-base mb-2">Check-in</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full h-12 justify-start border-2" data-testid="checkin-date">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {checkIn ? format(checkIn, 'PPP') : 'Select date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-white"><Calendar mode="single" selected={checkIn} onSelect={setCheckIn} /></PopoverContent>
              </Popover>
            </div>

            <div>
              <Label className="text-[#0B1F3A] font-semibold text-base mb-2">Check-out</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full h-12 justify-start border-2" data-testid="checkout-date">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {checkOut ? format(checkOut, 'PPP') : 'Select date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-white"><Calendar mode="single" selected={checkOut} onSelect={setCheckOut} /></PopoverContent>
              </Popover>
            </div>

            <div>
              <Label className="text-[#0B1F3A] font-semibold text-base mb-2">Guests</Label>
              <Input type="number" defaultValue="2" min="1" className="h-12 border-2" data-testid="guests-input" />
            </div>

            <div>
              <Label className="text-[#0B1F3A] font-semibold text-base mb-2">Rooms</Label>
              <Input type="number" defaultValue="1" min="1" className="h-12 border-2" data-testid="rooms-input" />
            </div>
          </div>

          <Button className="w-full h-14 text-lg font-bold bg-[#3BAFDA] hover:bg-[#2e9dc4] gap-2" data-testid="search-hotels">
            <Search className="h-5 w-5" />
            Search Hotels
          </Button>
        </div>

        <div className="mt-12 text-center text-slate-600">
          <p>This is a demo page. Hotel booking functionality coming soon.</p>
        </div>
      </div>
    </div>
  );
};

export default HotelsPage;