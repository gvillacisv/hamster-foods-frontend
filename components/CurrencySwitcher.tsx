import React from 'react';

const SUPPORTED_CURRENCIES = [
  { code: 'EUR', name: 'Euro (€)' },
  { code: 'USD', name: 'US Dollar ($)' },
  { code: 'GBP', name: 'British Pound (£)' },
];

interface CurrencySwitcherProps {
  selectedCurrency: string;
  onCurrencyChange: (currencyCode: string) => void;
  className?: string;
}

const CurrencySwitcher: React.FC<CurrencySwitcherProps> = ({ selectedCurrency, onCurrencyChange, className = '' }) => {
  return (
    <div className={className}>
      <label htmlFor="currency-select" className="block text-sm font-medium text-gray-700 mb-1">
        Display Currency:
      </label>
      <select
        id="currency-select"
        value={selectedCurrency}
        onChange={(e) => onCurrencyChange(e.target.value)}
        className="block w-full pl-3 pr-10 py-2 text-base bg-white text-gray-900 border-gray-300 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm rounded-md shadow-sm"
      >
        {SUPPORTED_CURRENCIES.map((currency) => (
          <option key={currency.code} value={currency.code}>
            {currency.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CurrencySwitcher;