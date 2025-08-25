import React from 'react';
import { Info, AlertCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex items-start">
            <Info className="w-5 h-5 mr-2 mt-1 text-blue-400" />
            <div>
              <h3 className="font-semibold mb-2">About Pricing</h3>
              <p className="text-sm text-gray-300">
                Prices shown are indicative and based on current market rates. Actual jewelry prices may vary 
                depending on design complexity, brand, and local market conditions.
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 mr-2 mt-1 text-yellow-400" />
            <div>
              <h3 className="font-semibold mb-2">Disclaimer</h3>
              <p className="text-sm text-gray-300">
                This calculator provides estimates for educational purposes. Always consult with certified 
                jewelers for accurate pricing and current market rates.
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-4 text-center">
          <p className="text-sm text-gray-400">
            © 2025 Precious Metals Calculator. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;