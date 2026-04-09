import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowLeft, UtensilsCrossed, Coffee, Pizza, Salad } from 'lucide-react';

const foodItems = [
  { id: 1, name: 'Veg Thali', price: 120, icon: Salad, category: 'Main Course' },
  { id: 2, name: 'Chicken Biryani', price: 150, icon: Pizza, category: 'Main Course' },
  { id: 3, name: 'Masala Dosa', price: 80, icon: Pizza, category: 'Breakfast' },
  { id: 4, name: 'Tea/Coffee', price: 30, icon: Coffee, category: 'Beverages' },
];

const ECateringPage = () => {
  const navigate = useNavigate();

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
            <UtensilsCrossed className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-[#0B1F3A] mb-4">E-Catering Services</h1>
          <p className="text-lg text-slate-600">Order delicious meals during your train journey</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">Enter PNR to Order Food</h2>
            <div className="flex gap-4">
              <input 
                type="text" 
                placeholder="Enter your PNR number"
                className="flex-1 h-12 px-4 border-2 border-slate-200 rounded-lg focus:border-[#3BAFDA] outline-none"
                data-testid="pnr-input"
              />
              <Button className="h-12 px-8 bg-[#3BAFDA] hover:bg-[#2e9dc4]" data-testid="check-pnr">
                Check
              </Button>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-[#0B1F3A] mb-6">Popular Menu Items</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {foodItems.map(item => {
              const Icon = item.icon;
              return (
                <Card key={item.id} className="p-6 hover:shadow-lg transition-shadow" data-testid={`food-item-${item.id}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#3BAFDA]/10 rounded-full flex items-center justify-center">
                      <Icon className="h-8 w-8 text-[#3BAFDA]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-[#0B1F3A] text-lg">{item.name}</h4>
                      <p className="text-sm text-slate-600">{item.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#0B1F3A]">₹{item.price}</p>
                      <Button size="sm" className="mt-2 bg-[#3BAFDA] hover:bg-[#2e9dc4]" data-testid={`add-${item.id}`}>Add</Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ECateringPage;