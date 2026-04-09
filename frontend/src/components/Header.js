import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const Header = () => {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0B1F3A] shadow-md" data-testid="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Indian Railways Logo */}
          <div className="flex items-center" data-testid="railway-logo-container">
            <img 
              src="https://customer-assets.emergentagent.com/job_deee7b4e-57cd-4031-b37a-61870a0aa724/artifacts/97uxiteb_image.png" 
              alt="Indian Railways" 
              className="h-14 w-14 sm:h-16 sm:w-16 object-contain"
              data-testid="railway-logo"
            />
            <div className="ml-3 hidden md:block">
              <h1 className="text-white text-xl font-bold tracking-tight">Indian Railways</h1>
            </div>
          </div>

          {/* Center - Can add navigation if needed */}
          <div className="hidden lg:block">
            <span className="text-white/80 text-sm">Bharat ki Lifeline</span>
          </div>

          {/* Right side - IRCTC Logo and Language Switcher */}
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <img 
              src="https://customer-assets.emergentagent.com/job_deee7b4e-57cd-4031-b37a-61870a0aa724/artifacts/jpfjgou6_image.png" 
              alt="IRCTC" 
              className="h-14 w-14 sm:h-16 sm:w-16 object-contain"
              data-testid="irctc-logo"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;