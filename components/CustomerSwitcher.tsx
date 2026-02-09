import React from 'react';

interface Customer {
  id: string;
  name: string;
}

interface CustomerSwitcherProps {
  customers: Customer[];
  selectedCustomerId: string;
  onCustomerChange: (customerId: string) => void;
  className?: string;
}

const CustomerSwitcher: React.FC<CustomerSwitcherProps> = ({ customers, selectedCustomerId, onCustomerChange, className = '' }) => {
  return (
    <div className={className}>
      <label htmlFor="customer-select" className="block text-sm font-medium text-gray-700 mb-1">
        View Dashboard As:
      </label>
      <select
        id="customer-select"
        value={selectedCustomerId}
        onChange={(e) => onCustomerChange(e.target.value)}
        className="block w-full pl-3 pr-10 py-2 text-base bg-white text-gray-900 border-gray-300 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm rounded-md shadow-sm"
      >
        {customers.map((customer) => (
          <option key={customer.id} value={customer.id}>
            {customer.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CustomerSwitcher;