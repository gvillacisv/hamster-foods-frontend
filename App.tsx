import React, { useState, useEffect, useCallback } from 'react';
import { getMockCustomerTierData } from './services/mockApi';
import type { CustomerData } from './types';
import TierDisplay from './components/TierDisplay';
import TierProgress from './components/TierProgress';
import StatsCard from './components/StatsCard';
import HistoryLog from './components/HistoryLog';
import { TIERS, CURRENCY_SYMBOLS } from './constants';
import CustomerSwitcher from './components/CustomerSwitcher';

const CUSTOMER_IDS = [
  { id: 'c123-e456-i789', name: 'Fuzzy Hamster' },
  { id: 'customer-001', name: 'Champion Charlie' },
  { id: 'customer-002', name: 'Loyal Lucy' },
  { id: 'customer-003', name: 'Rookie Rick' },
  { id: 'customer-004', name: 'Newbie Nate' },
];

const App: React.FC = () => {
  const [customerData, setCustomerData] = useState<CustomerData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentCustomerId, setCurrentCustomerId] = useState<string>(CUSTOMER_IDS[0].id);

  const fetchData = useCallback(async (customerId: string) => {
    setLoading(true);
    // The application is currently configured to use mock data.
    // Currency is hardcoded to 'EUR' as it's an internal backend concern.
    const data = await getMockCustomerTierData(customerId, 'EUR');
    setCustomerData(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData(currentCustomerId);
  }, [currentCustomerId, fetchData]);

  const renderContent = () => {
    if (loading || !customerData) {
      return (
        <div className="md:col-span-3 flex items-center justify-center min-h-[40vh]">
          <div className="text-xl font-semibold text-gray-700">Loading Tier Status...</div>
        </div>
      );
    }
    
    const currentTierInfo = TIERS.find(t => t.name === customerData.currentTier) || TIERS[0];
    const isChampion = customerData.currentTier === 'Champion';
    const currencySymbol = CURRENCY_SYMBOLS[customerData.displayCurrency] || customerData.displayCurrency;
  
    return (
      <>
        <div className="md:col-span-3 bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
          <TierDisplay tier={currentTierInfo} />
          <TierProgress
            currentTier={currentTierInfo}
            nextTierName={customerData.nextTier}
            amountToNextTier={customerData.amountToNextTier}
            progressPercentage={customerData.overallProgressPercentage}
            topTierThreshold={customerData.topTierThreshold}
            tiers={TIERS}
            currencySymbol={currencySymbol}
          />
        </div>

        <StatsCard
          title="Total Spent (Last 10 Days)"
          value={`${currencySymbol}${customerData.currentTotal.toFixed(2)}`}
          className={isChampion ? 'md:col-span-3' : 'md:col-span-2'}
        />
        {!isChampion && (
          <StatsCard
            title="Amount to Next Tier"
            value={customerData.amountToNextTier > 0 ? `${currencySymbol}${customerData.amountToNextTier.toFixed(2)}` : 'Top Tier Reached!'}
          />
        )}

        <div className="md:col-span-3 bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
          <h2 className="text-xl font-bold mb-4 text-gray-700">Tier History</h2>
          <HistoryLog history={customerData.tierHistory} currencySymbol={currencySymbol} />
        </div>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-yellow-600">Hamster Foods Rewards</h1>
            <p className="text-gray-600 mt-1">
              Welcome back, <span className="font-semibold">{loading ? '...' : (customerData?.customerName || 'Guest')}!</span>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <CustomerSwitcher
              customers={CUSTOMER_IDS}
              selectedCustomerId={currentCustomerId}
              onCustomerChange={setCurrentCustomerId}
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </header>
      
      <main className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;