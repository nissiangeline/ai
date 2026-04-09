import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { Button } from '../components/ui/button';
import { ArrowLeft, Camera, Image as ImageIcon } from 'lucide-react';

const images = [
  { id: 1, url: 'https://images.unsplash.com/photo-1760572938662-adffc9db226c?w=600&q=85', title: 'Vande Bharat Express' },
  { id: 2, url: 'https://images.unsplash.com/photo-1567255097545-018d2b9c414c?w=600&q=85', title: 'Taj Mahal' },
  { id: 3, url: 'https://images.unsplash.com/photo-1694783079572-eaeff4bee78b?w=600&q=85', title: 'Kerala Backwaters' },
  { id: 4, url: 'https://images.unsplash.com/photo-1774474502890-2679371919d0?w=600&q=85', title: 'Modern Train' },
  { id: 5, url: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&q=85', title: 'Himachal Mountains' },
  { id: 6, url: 'https://images.unsplash.com/photo-1603262110119-2d5e1f46bc7e?w=600&q=85', title: 'Rajasthan Fort' },
];

const GalleryPage = () => {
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
            <Camera className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-[#0B1F3A] mb-4">Photo Gallery</h1>
          <p className="text-lg text-slate-600">Explore beautiful destinations and trains across India</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map(img => (
            <div key={img.id} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all" data-testid={`gallery-image-${img.id}`}>
              <img src={img.url} alt={img.title} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <p className="text-white font-bold text-lg p-4">{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;