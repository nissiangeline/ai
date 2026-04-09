import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { Button } from '../components/ui/button';
import { ArrowLeft } from 'lucide-react';

const GenericServicePage = ({ title, icon: Icon, description }) => {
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
            <Icon className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-[#0B1F3A] mb-4">{title}</h1>
          <p className="text-lg text-slate-600">{description}</p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-12 text-center">
          <p className="text-xl text-slate-700 mb-6">
            This service page is under development.
          </p>
          <p className="text-slate-600">
            We are working hard to bring you this feature soon. Stay tuned!
          </p>
        </div>
      </div>
    </div>
  );
};

export default GenericServicePage;