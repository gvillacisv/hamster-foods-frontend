import React from 'react';

interface ApiErrorDisplayProps {
  error: string;
  onRetry: () => void;
  onUseMockData: () => void;
}

const ApiErrorDisplay: React.FC<ApiErrorDisplayProps> = ({ error, onRetry, onUseMockData }) => {
  let title = "An Error Occurred";
  let nextSteps: React.ReactNode = null;

  // Use a case-insensitive check to determine the type of error
  const isConnectionError = error.toLowerCase().includes('failed to fetch') && !error.includes('Server responded with');
  const isServerError = error.includes('Server responded with');

  if (isConnectionError) {
    title = "Could Not Connect to API";
    nextSteps = (
      <>
        <h3 className="font-semibold text-gray-800">What to do next:</h3>
        <p className="mt-2 text-sm text-gray-700">
          This is often a network or CORS issue. Check your browser's developer console (specifically the Network tab) for more details. Also, ensure the backend server is running correctly.
        </p>
      </>
    );
  } else if (isServerError) {
    title = "API Server Error";
    nextSteps = (
      <>
        <h3 className="font-semibold text-gray-800">What to do next:</h3>
        <p className="mt-2 text-sm text-gray-700">
          The application successfully connected to the backend, but the server responded with the error shown above. Check the terminal where your backend server is running for logs and stack traces.
        </p>
      </>
    );
  } else {
    // Generic fallback for other types of errors
    title = "An Unexpected Error Occurred";
    nextSteps = (
      <p className="mt-2 text-sm text-gray-700">
        Something went wrong. Please try again. If the problem persists, check the browser's developer console for more detailed information.
      </p>
    );
  }

  return (
    <div className="md:col-span-3 bg-red-50 p-6 rounded-2xl shadow-lg border border-red-200">
      <div className="text-center">
        <svg className="mx-auto h-12 w-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <h2 className="mt-4 text-2xl font-bold text-red-800">{title}</h2>
      </div>

      <div className="mt-4 bg-gray-100 p-4 rounded-lg border border-gray-300">
        <p className="text-sm font-mono text-gray-800 whitespace-pre-wrap text-center">{error}</p>
      </div>

      <div className="mt-6 bg-white p-4 rounded-lg border border-red-200">
        {nextSteps}
      </div>

      <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
        <button
          onClick={onRetry}
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          <svg className="-ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 110 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.885-.666A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566z" clipRule="evenodd" />
          </svg>
          Retry Connection
        </button>
        <button
          onClick={onUseMockData}
          className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
        >
          View with Sample Data
        </button>
      </div>
    </div>
  );
};

export default ApiErrorDisplay;