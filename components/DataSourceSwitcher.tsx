import React from 'react';

type DataSource = 'api' | 'mock';

interface DataSourceSwitcherProps {
  dataSource: DataSource;
  onDataSourceChange: (source: DataSource) => void;
  className?: string;
}

const DataSourceSwitcher: React.FC<DataSourceSwitcherProps> = ({ dataSource, onDataSourceChange, className = '' }) => {
  return (
    <div className={className}>
      <label htmlFor="source-select" className="block text-sm font-medium text-gray-700 mb-1">
        Data Source:
      </label>
      <select
        id="source-select"
        value={dataSource}
        onChange={(e) => onDataSourceChange(e.target.value as DataSource)}
        className="block w-full pl-3 pr-10 py-2 text-base bg-white text-gray-900 border-gray-300 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm rounded-md shadow-sm"
      >
        <option value="api">Live API</option>
        <option value="mock">Sample Data</option>
      </select>
    </div>
  );
};

export default DataSourceSwitcher;