import React, { useState, useEffect } from 'react';
import { Calculator as CalculatorIcon, Gem, Weight, Percent, DollarSign, Globe } from 'lucide-react';
import { JewelryCalculation, PriceBreakdown } from '../types';
import { calculateJewelryPrice, formatCurrency } from '../utils/calculator';

type Props = { selectedRegion?: string };

const Calculator: React.FC<Props> = ({ selectedRegion }) => {
  const [calculation, setCalculation] = useState<JewelryCalculation>({
    weight: 0,
    metalType: 'gold',
    carat: '22k',
    makingChargeType: 'percentage',
    makingChargeValue: 10,
    region: selectedRegion || 'India - Mumbai'
  });

  const [result, setResult] = useState<PriceBreakdown | null>(null);

  useEffect(() => {
    // sync external region into calculation
    if (selectedRegion && selectedRegion !== calculation.region) {
      setCalculation(prev => ({ ...prev, region: selectedRegion }));
      return;
    }

    if (calculation.weight > 0) {
      const calculationResult = calculateJewelryPrice(calculation);
      setResult(calculationResult);
    } else {
      setResult(null);
    }
  }, [calculation, selectedRegion]);

  const handleInputChange = (
    field: keyof JewelryCalculation,
    value: string | number | 'gold' | 'silver' | 'percentage' | 'fixed' | undefined
  ) => {
    const patch: Partial<JewelryCalculation> = { [field]: value } as Partial<JewelryCalculation>;
    setCalculation(prev => ({ ...prev, ...patch }));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <div className="flex items-center mb-6">
        <CalculatorIcon className="w-6 h-6 text-blue-600 mr-2" />
        <h2 className="text-2xl font-bold text-gray-800">Jewelry Price Calculator</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Gem className="inline w-4 h-4 mr-1" />
              Metal Type
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="metalType"
                  value="gold"
                  checked={calculation.metalType === 'gold'}
                  onChange={(e) => handleInputChange('metalType', e.target.value as 'gold' | 'silver')}
                  className="mr-2"
                />
                <span className="text-yellow-600 font-semibold">Gold</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="metalType"
                  value="silver"
                  checked={calculation.metalType === 'silver'}
                  onChange={(e) => handleInputChange('metalType', e.target.value as 'gold' | 'silver')}
                  className="mr-2"
                />
                <span className="text-gray-500 font-semibold">Silver</span>
              </label>
            </div>
          </div>

          {calculation.metalType === 'gold' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Carat</label>
              <select
                value={calculation.carat}
                onChange={(e) => handleInputChange('carat', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                <option value="24k">24K (Pure Gold)</option>
                <option value="22k">22K</option>
                <option value="18k">18K</option>
                <option value="14k">14K</option>
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Weight className="inline w-4 h-4 mr-1" />
              Weight (grams)
            </label>
            <input
              type="number"
              value={calculation.weight || ''}
              onChange={(e) => handleInputChange('weight', parseFloat(e.target.value) || 0)}
              placeholder="Enter weight in grams"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Globe className="inline w-4 h-4 mr-1" />
              Region (selected)
            </label>
            <div className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-700">{calculation.region || selectedRegion || 'Not selected'}</div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Making Charge
            </label>
            <div className="flex space-x-4 mb-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="makingChargeType"
                  value="percentage"
                  checked={calculation.makingChargeType === 'percentage'}
                  onChange={(e) => handleInputChange('makingChargeType', e.target.value as 'percentage' | 'fixed')}
                  className="mr-2"
                />
                <Percent className="w-4 h-4 mr-1" />
                Percentage
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="makingChargeType"
                  value="fixed"
                  checked={calculation.makingChargeType === 'fixed'}
                  onChange={(e) => handleInputChange('makingChargeType', e.target.value as 'percentage' | 'fixed')}
                  className="mr-2"
                />
                <DollarSign className="w-4 h-4 mr-1" />
                Fixed Amount
              </label>
            </div>
            <input
              type="number"
              value={calculation.makingChargeValue || ''}
              onChange={(e) => handleInputChange('makingChargeValue', parseFloat(e.target.value) || 0)}
              placeholder={calculation.makingChargeType === 'percentage' ? 'Enter percentage' : 'Enter fixed amount'}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Price Breakdown</h3>
          
          {result ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-gray-600">Price per gram:</span>
                <span className="font-semibold">{formatCurrency(result.pricePerGram, calculation.region)}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-gray-600">Base price ({calculation.weight}g):</span>
                <span className="font-semibold">{formatCurrency(result.basePrice, calculation.region)}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-gray-600">Making charge:</span>
                <span className="font-semibold">{formatCurrency(result.makingCharge, calculation.region)}</span>
              </div>
              <div className="flex justify-between items-center py-3 px-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg">
                <span className="text-lg font-bold text-gray-800">Total Price:</span>
                <span className="text-xl font-bold text-green-700">{formatCurrency(result.finalPrice, calculation.region)}</span>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-8">
              Enter jewelry details to calculate price
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Calculator;