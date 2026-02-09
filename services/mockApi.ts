import type { CustomerData } from '../types';

const mockDatabase: { [key: string]: Omit<CustomerData, 'displayCurrency'> } = {
  'c123-e456-i789': {
    customerId: 'c123-e456-i789',
    customerName: 'Fuzzy Hamster (Sample)',
    currentTier: 'Loyal',
    currentTotal: 21.44,
    amountToNextTier: 1.56,
    nextTier: 'Champion',
    overallProgressPercentage: 93.22,
    topTierThreshold: 23,
    tierHistory: [
      { id: 'th-f3', tier: 'Loyal', date: '2024-07-25T18:00:00Z', totalAtChange: 16.00 },
      { id: 'th-f2', tier: 'Rookie', date: '2024-07-20T11:30:00Z', totalAtChange: 8.50 },
      { id: 'th-f1', tier: 'No Tier', date: '2024-07-15T10:00:00Z', totalAtChange: 0.00 },
    ],
  },
  'customer-001': {
    customerId: 'customer-001',
    customerName: 'Champion Charlie (Sample)',
    currentTier: 'Champion',
    currentTotal: 25.00,
    amountToNextTier: 0,
    nextTier: null,
    overallProgressPercentage: 100,
    topTierThreshold: 23,
    tierHistory: [
      { id: 'th-c4', tier: 'Champion', date: '2024-06-01T18:45:00Z', totalAtChange: 24.00 },
      { id: 'th-c3', tier: 'Loyal', date: '2024-04-20T11:30:00Z', totalAtChange: 17.00 },
      { id: 'th-c2', tier: 'Rookie', date: '2024-02-15T14:00:00Z', totalAtChange: 8.50 },
      { id: 'th-c1', tier: 'No Tier', date: '2024-01-10T09:15:00Z', totalAtChange: 0.00 },
    ],
  },
  'customer-002': {
    customerId: 'customer-002',
    customerName: 'Loyal Lucy (Sample)',
    currentTier: 'Loyal',
    currentTotal: 18.00,
    amountToNextTier: 5.00,
    nextTier: 'Champion',
    overallProgressPercentage: 78.26,
    topTierThreshold: 23,
    tierHistory: [
      { id: 'th-l3', tier: 'Loyal', date: '2024-07-01T20:00:00Z', totalAtChange: 16.50 },
      { id: 'th-l2', tier: 'Rookie', date: '2024-05-11T12:20:00Z', totalAtChange: 10.00 },
      { id: 'th-l1', tier: 'No Tier', date: '2024-03-05T10:00:00Z', totalAtChange: 0.00 },
    ],
  },
  'customer-003': {
    customerId: 'customer-003',
    customerName: 'Rookie Rick (Sample)',
    currentTier: 'Rookie',
    currentTotal: 10.00,
    amountToNextTier: 5.00,
    nextTier: 'Loyal',
    overallProgressPercentage: 43.48,
    topTierThreshold: 23,
    tierHistory: [
      { id: 'th-r2', tier: 'Rookie', date: '2024-07-15T13:05:00Z', totalAtChange: 7.50 },
      { id: 'th-r1', tier: 'No Tier', date: '2024-06-10T08:00:00Z', totalAtChange: 0.00 },
    ],
  },
  'customer-004': {
    customerId: 'customer-004',
    customerName: 'Newbie Nate (Sample)',
    currentTier: 'No Tier',
    currentTotal: 5.00,
    amountToNextTier: 2.00,
    nextTier: 'Rookie',
    overallProgressPercentage: 21.74,
    topTierThreshold: 23,
    tierHistory: [
      { id: 'th-n1', tier: 'No Tier', date: '2024-07-20T16:00:00Z', totalAtChange: 0.00 },
    ],
  },
};

const MOCK_RATES_FROM_EUR: { [key: string]: number } = {
  EUR: 1.0,
  GBP: 0.85, // 1 EUR = 0.85 GBP
  USD: 1.08, // 1 EUR = 1.08 USD
};

export const getMockCustomerTierData = (customerId: string, currency: string): Promise<CustomerData> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const baseData = JSON.parse(JSON.stringify(mockDatabase[customerId] || mockDatabase['c123-e456-i789']));
      const rate = MOCK_RATES_FROM_EUR[currency.toUpperCase()] || 1.0;
      
      const convertedData: CustomerData = {
        ...baseData,
        displayCurrency: currency.toUpperCase(),
        currentTotal: baseData.currentTotal * rate,
        amountToNextTier: baseData.amountToNextTier * rate,
        topTierThreshold: baseData.topTierThreshold * rate,
        tierHistory: baseData.tierHistory.map((item: any) => ({
          ...item,
          totalAtChange: item.totalAtChange * rate,
        })),
      };

      resolve(convertedData);
    }, 300); // Simulate network delay
  });
};