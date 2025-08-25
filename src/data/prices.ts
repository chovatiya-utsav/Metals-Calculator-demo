import { RegionalPrices } from '../types';

// Mock data representing current market prices (in local currency per gram)
export const regionalPrices: RegionalPrices = {
  'India - Mumbai': {
    gold: {
      '24k': 6200,
      '22k': 5680,
      '18k': 4650,
      '14k': 3620
    },
    silver: 75
  },
  'India - Delhi': {
    gold: {
      '24k': 6180,
      '22k': 5660,
      '18k': 4630,
      '14k': 3600
    },
    silver: 74
  },
  'India - Chennai': {
    gold: {
      '24k': 6150,
      '22k': 5640,
      '18k': 4610,
      '14k': 3580
    },
    silver: 73
  },
  'India - Kolkata': {
    gold: {
      '24k': 6170,
      '22k': 5650,
      '18k': 4620,
      '14k': 3590
    },
    silver: 74
  },
  // Additional Indian cities for more coverage
  'India - Bangalore': {
    gold: {
      '24k': 6160,
      '22k': 5645,
      '18k': 4615,
      '14k': 3585
    },
    silver: 73
  },
  'India - Hyderabad': {
    gold: {
      '24k': 6155,
      '22k': 5642,
      '18k': 4612,
      '14k': 3582
    },
    silver: 73
  },
  'India - Pune': {
    gold: {
      '24k': 6190,
      '22k': 5670,
      '18k': 4640,
      '14k': 3610
    },
    silver: 74
  },
  'India - Ahmedabad': {
    gold: {
      '24k': 6140,
      '22k': 5620,
      '18k': 4590,
      '14k': 3560
    },
    silver: 72
  },
  'India - Jaipur': {
    gold: {
      '24k': 6130,
      '22k': 5610,
      '18k': 4580,
      '14k': 3550
    },
    silver: 72
  },
  'India - Lucknow': {
    gold: {
      '24k': 6120,
      '22k': 5600,
      '18k': 4570,
      '14k': 3540
    },
    silver: 71
  },
  'India - Surat': {
    gold: {
      '24k': 6158,
      '22k': 5640,
      '18k': 4610,
      '14k': 3580
    },
    silver: 73
  },
  'India - Kochi': {
    gold: {
      '24k': 6110,
      '22k': 5590,
      '18k': 4560,
      '14k': 3530
    },
    silver: 71
  },
  'India - Bhopal': {
    gold: {
      '24k': 6105,
      '22k': 5585,
      '18k': 4555,
      '14k': 3525
    },
    silver: 71
  },
  'India - Indore': {
    gold: {
      '24k': 6100,
      '22k': 5580,
      '18k': 4550,
      '14k': 3520
    },
    silver: 71
  },
  'India - Noida': {
    gold: {
      '24k': 6185,
      '22k': 5665,
      '18k': 4635,
      '14k': 3605
    },
    silver: 74
  },

  'USA - New York': {
    gold: {
      '24k': 65,
      '22k': 59.5,
      '18k': 48.75,
      '14k': 37.9
    },
    silver: 0.78
  },
  'USA - Los Angeles': {
    gold: {
      '24k': 64.8,
      '22k': 59.4,
      '18k': 48.6,
      '14k': 37.8
    },
    silver: 0.77
  },
  'UK - London': {
    gold: {
      '24k': 52,
      '22k': 47.7,
      '18k': 39,
      '14k': 30.3
    },
    silver: 0.63
  },
  'UK - Birmingham': {
    gold: {
      '24k': 51.8,
      '22k': 47.5,
      '18k': 38.9,
      '14k': 30.2
    },
    silver: 0.62
  },
  'UAE - Dubai': {
    gold: {
      '24k': 240,
      '22k': 220,
      '18k': 180,
      '14k': 140
    },
    silver: 2.9
  },
  'UAE - Abu Dhabi': {
    gold: {
      '24k': 238,
      '22k': 218,
      '18k': 178,
      '14k': 138
    },
    silver: 2.8
  },
  'Singapore': {
    gold: {
      '24k': 88,
      '22k': 80.7,
      '18k': 66,
      '14k': 51.3
    },
    silver: 1.05
  },
  'Hong Kong': {
    gold: {
      '24k': 510,
      '22k': 467,
      '18k': 383,
      '14k': 298
    },
    silver: 6.1
  },
  'Australia - Sydney': {
    gold: {
      '24k': 95,
      '22k': 87.1,
      '18k': 71.3,
      '14k': 55.4
    },
    silver: 1.14
  },
  'Canada - Toronto': {
    gold: {
      '24k': 87,
      '22k': 79.8,
      '18k': 65.3,
      '14k': 50.8
    },
    silver: 1.04
  }
};

export const currencySymbols = {
  'India - Mumbai': '₹',
  'India - Delhi': '₹',
  'India - Chennai': '₹',
  'India - Kolkata': '₹',
  'India - Bangalore': '₹',
  'India - Hyderabad': '₹',
  'India - Pune': '₹',
  'India - Ahmedabad': '₹',
  'India - Jaipur': '₹',
  'India - Lucknow': '₹',
  'India - Surat': '₹',
  'India - Kochi': '₹',
  'India - Bhopal': '₹',
  'India - Indore': '₹',
  'India - Noida': '₹',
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

export const countries = {
  'India': [
    'India - Mumbai',
    'India - Delhi',
    'India - Chennai',
    'India - Kolkata',
    'India - Bangalore',
    'India - Hyderabad',
    'India - Pune',
    'India - Ahmedabad',
    'India - Jaipur',
    'India - Lucknow',
    'India - Surat',
    'India - Kochi',
    'India - Bhopal',
    'India - Indore',
    'India - Noida'
  ],
  'USA': ['USA - New York', 'USA - Los Angeles'],
  'UK': ['UK - London', 'UK - Birmingham'],
  'UAE': ['UAE - Dubai', 'UAE - Abu Dhabi'],
  'Singapore': ['Singapore'],
  'Hong Kong': ['Hong Kong'],
  'Australia': ['Australia - Sydney'],
  'Canada': ['Canada - Toronto']
};