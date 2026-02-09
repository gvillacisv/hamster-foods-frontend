import type { CustomerData } from '../types';

const API_BASE_URL = 'http://localhost:8000/api/v1';

export const getCustomerTierData = async (customerId: string, currency: string): Promise<CustomerData> => {
  if (!customerId) {
    throw new Error("Customer ID must be provided.");
  }
  
  const url = new URL(`${API_BASE_URL}/customers/${customerId}/tier-status`);
  url.searchParams.append('target_currency', currency);

  const response = await fetch(url.toString());
  
  if (!response.ok) {
    const errorBody = await response.text();
    console.error("API Error Response:", errorBody);
    throw new Error(`Failed to fetch tier data. Server responded with ${response.status}.`);
  }

  const data = await response.json();
  
  return {
    customerId: data.customerId,
    customerName: data.customerName,
    currentTier: data.currentTier,
    currentTotal: data.currentTotal,
    displayCurrency: data.displayCurrency,
    amountToNextTier: data.amountToNextTier,
    nextTier: data.nextTier,
    overallProgressPercentage: data.overallProgressPercentage,
    topTierThreshold: data.topTierThreshold,
    tierHistory: data.tierHistory.map((item: any) => ({
      id: item.id,
      tier: item.tier,
      date: item.date,
      totalAtChange: item.totalAtChange,
      // Ensure changeReason is passed through, even if not used in UI yet
      changeReason: item.changeReason
    }))
  };
};