export interface MetalPrice {
  gold: {
    '24k': number;
    '22k': number;
    '18k': number;
    '14k': number;
  };
  silver: number;
}

export interface RegionalPrices {
  [region: string]: MetalPrice;
}

export interface JewelryCalculation {
  weight: number;
  metalType: 'gold' | 'silver';
  carat?: keyof MetalPrice['gold'];
  makingChargeType: 'percentage' | 'fixed';
  makingChargeValue: number;
  region: string;
}

export interface PriceBreakdown {
  basePrice: number;
  makingCharge: number;
  finalPrice: number;
  pricePerGram: number;
}