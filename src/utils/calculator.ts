import { JewelryCalculation, PriceBreakdown } from '../types';
import { regionalPrices } from '../data/prices';

export const calculateJewelryPrice = (calculation: JewelryCalculation): PriceBreakdown | null => {
  const regionPrices = regionalPrices[calculation.region];
  if (!regionPrices) return null;

  let pricePerGram: number;

  if (calculation.metalType === 'gold') {
    if (!calculation.carat) return null;
    pricePerGram = regionPrices.gold[calculation.carat];
  } else {
    pricePerGram = regionPrices.silver;
  }

  const basePrice = pricePerGram * calculation.weight;
  
  let makingCharge: number;
  if (calculation.makingChargeType === 'percentage') {
    makingCharge = (basePrice * calculation.makingChargeValue) / 100;
  } else {
    makingCharge = calculation.makingChargeValue;
  }

  const finalPrice = basePrice + makingCharge;

  return {
    basePrice,
    makingCharge,
    finalPrice,
    pricePerGram
  };
};

export const formatCurrency = (amount: number, region: string): string => {
  const symbols: { [key: string]: string } = {
    'India - Mumbai': '₹',
    'India - Delhi': '₹',
    'India - Chennai': '₹',
    'India - Kolkata': '₹',
    'USA - New York': '$',
    'USA - Los Angeles': '$',
    'UK - London': '£',
    'UK - Birmingham': '£',
    'UAE - Dubai': 'AED ',
    'UAE - Abu Dhabi': 'AED ',
    'Singapore': 'S$',
    'Hong Kong': 'HK$',
    'Australia - Sydney': 'A$',
    'Canada - Toronto': 'C$'
  };
  
  return `${symbols[region] || ''}${amount.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
};