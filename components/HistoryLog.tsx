import React from 'react';
import type { TierHistoryItem } from '../types';
import { TIER_ICONS } from '../constants';

interface HistoryLogProps {
  history: TierHistoryItem[];
  currencySymbol: string;
}

const HistoryLog: React.FC<HistoryLogProps> = ({ history, currencySymbol }) => {
  if (history.length === 0) {
    return <p className="text-gray-500 text-center">No tier history yet.</p>;
  }

  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {history.map((item, itemIdx) => {
          const Icon = TIER_ICONS[item.tier];
          return (
            <li key={item.id}>
              <div className="relative pb-8">
                {itemIdx !== history.length - 1 ? (
                  <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                ) : null}
                <div className="relative flex space-x-3 items-center">
                  <div>
                    <span className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center ring-8 ring-white">
                      <Icon className="h-5 w-5 text-gray-500" />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                    <div>
                      <p className="text-sm text-gray-800">
                        Became a <span className="font-bold">{item.tier}</span> member
                      </p>
                      {item.totalAtChange > 0 && (
                        <p className="text-xs text-gray-500">
                          Total spent at the time: {currencySymbol}{item.totalAtChange.toFixed(2)}
                        </p>
                      )}
                    </div>
                    <div className="text-right text-sm whitespace-nowrap text-gray-500">
                      <time dateTime={item.date}>{new Date(item.date).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true })}</time>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default HistoryLog;