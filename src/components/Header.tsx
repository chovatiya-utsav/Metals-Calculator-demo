import React from 'react';
import { Crown } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-yellow-600 via-yellow-500 to-amber-500 text-white py-8 mb-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center">
          <Crown className="w-8 h-8 mr-3" />
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-2">Precious Metals Calculator</h1>
            <p className="text-lg opacity-90">Calculate Gold & Silver Jewelry Prices with Live Market Rates</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;