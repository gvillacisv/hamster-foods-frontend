import type { CustomerData } from '../types';

const getRelativeDate = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
};

const mockDatabase: { [key: string]: Omit<CustomerData, 'displayCurrency'> } = {
  'customer-001': {
    customerId: 'customer-001',
    customerName: 'Champion (Sample)',
    currentTier: 'Champion',
    currentTotal: 33.50,
    amountToNextTier: 0,
    nextTier: null,
    overallProgressPercentage: 100,
    topTierThreshold: 23,
    tierHistory: [
      { id: 'th-c4', tier: 'Champion', date: getRelativeDate(30), totalAtChange: 24.00, changeReason: 'TRANSACTION' },
      { id: 'th-c3', tier: 'Loyal', date: getRelativeDate(60), totalAtChange: 17.00, changeReason: 'TRANSACTION' },
      { id: 'th-c2', tier: 'Rookie', date: getRelativeDate(120), totalAtChange: 8.50, changeReason: 'TRANSACTION' },
      { id: 'th-c1', tier: 'No Tier', date: getRelativeDate(180), totalAtChange: 0.00, changeReason: 'TRANSACTION' },
    ],
  },
  'customer-002': {
    customerId: 'customer-002',
    customerName: 'Loyal (Sample)',
    currentTier: 'Loyal',
    currentTotal: 18.00,
    amountToNextTier: 5.00,
    nextTier: 'Champion',
    overallProgressPercentage: 78.26,
    topTierThreshold: 23,
    tierHistory: [
      { id: 'th-l3', tier: 'Loyal', date: getRelativeDate(20), totalAtChange: 16.50, changeReason: 'TRANSACTION' },
      { id: 'th-l2', tier: 'Rookie', date: getRelativeDate(45), totalAtChange: 10.00, changeReason: 'TRANSACTION' },
      { id: 'th-l1', tier: 'No Tier', date: getRelativeDate(90), totalAtChange: 0.00, changeReason: 'TRANSACTION' },
    ],
  },
  'customer-003': {
    customerId: 'customer-003',
    customerName: 'Rookie (Sample)',
    currentTier: 'Rookie',
    currentTotal: 10.00,
    amountToNextTier: 5.00,
    nextTier: 'Loyal',
    overallProgressPercentage: 43.48,
    topTierThreshold: 23,
    tierHistory: [
      { id: 'th-r2', tier: 'Rookie', date: getRelativeDate(15), totalAtChange: 7.50, changeReason: 'TRANSACTION' },
      { id: 'th-r1', tier: 'No Tier', date: getRelativeDate(30), totalAtChange: 0.00, changeReason: 'TRANSACTION' },
    ],
  },
  'customer-004': {
    customerId: 'customer-004',
    customerName: 'Newbie (Sample)',
    currentTier: 'No Tier',
    currentTotal: 5.00,
    amountToNextTier: 2.00,
    nextTier: 'Rookie',
    overallProgressPercentage: 21.74,
    topTierThreshold: 23,
    tierHistory: [
      { id: 'th-n1', tier: 'No Tier', date: getRelativeDate(10), totalAtChange: 0.00, changeReason: 'TRANSACTION' },
    ],
  },
  'customer-005': {
    customerId: 'customer-005',
    customerName: 'Demoted (Sample)',
    currentTier: 'No Tier',
    currentTotal: 0.00,
    amountToNextTier: 7.00,
    nextTier: 'Rookie',
    overallProgressPercentage: 0,
    topTierThreshold: 23,
    tierHistory: [
      { id: 'th-d3', tier: 'No Tier', date: getRelativeDate(1), totalAtChange: 0.00, changeReason: 'EXPIRATION' },
      { id: 'th-d2', tier: 'Rookie', date: getRelativeDate(15), totalAtChange: 9.00, changeReason: 'TRANSACTION' },
      { id: 'th-d1', tier: 'No Tier', date: getRelativeDate(60), totalAtChange: 0.00, changeReason: 'TRANSACTION' },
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
      const baseData = JSON.parse(JSON.stringify(mockDatabase[customerId] || mockDatabase['customer-001']));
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
