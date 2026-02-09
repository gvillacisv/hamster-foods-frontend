import React from 'react';

interface MockDataBannerProps {
  onRetry: () => void;
}

const MockDataBanner: React.FC<MockDataBannerProps> = ({ onRetry }) => {
  return (
    <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4" role="alert">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div>
          <p className="font-bold">Offline Mode</p>
          <p>You are currently viewing sample data. The backend API is not connected.</p>
        </div>
        <button
          onClick={onRetry}
          className="ml-4 flex-shrink-0 inline-flex items-center px-4 py-2 border border-yellow-600 text-sm font-medium rounded-md text-yellow-800 bg-yellow-200 hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
        >
          Try to Reconnect
        </button>
      </div>
    </div>
  );
};

export default MockDataBanner;
