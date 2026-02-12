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
    let detailMessage = '';
    try {
      // Try to parse the specific error detail from the API's JSON response
      const errorData = await response.json();
      if (errorData && errorData.detail) {
        detailMessage = `: ${errorData.detail}`;
      }
    } catch (e) {
      // The response might not be JSON, so we can ignore the parse error.
      // The generic status code is sufficient in that case.
    }
    throw new Error(`Server responded with ${response.status}${detailMessage}`);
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