import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  className?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, className = '' }) => {
  return (
    <div className={`bg-white p-6 rounded-2xl shadow-lg border border-gray-200 text-center ${className}`}>
      <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</h3>
      <p className="mt-1 text-3xl font-semibold text-gray-900">{value}</p>
    </div>
  );
};

export default StatsCard;