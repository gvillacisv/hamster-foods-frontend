import React from 'react';
import type { TierLevel, TierName } from '../types';

interface TierProgressProps {
  currentTier: TierLevel;
  nextTierName: TierName | null;
  amountToNextTier: number;
  progressPercentage: number;
  topTierThreshold: number;
  tiers: TierLevel[];
  currencySymbol: string;
}

const TierProgress: React.FC<TierProgressProps> = ({
  currentTier,
  nextTierName,
  amountToNextTier,
  progressPercentage,
  topTierThreshold,
  tiers,
  currencySymbol,
}) => {
  const isChampion = currentTier.name === 'Champion';
  const displayMax = topTierThreshold;

  const tierColorMap: { [key: string]: string } = {
    // Match the color to the tier's theme.
    'No Tier': 'bg-gray-400',
    'Rookie': 'bg-green-500',
    'Loyal': 'bg-blue-500',
    'Champion': 'bg-yellow-500',
  };

  // Combine the 0 start point with the other tiers for easier rendering
  const allMarkers = [{ name: 'Start', threshold: 0 }, ...tiers.filter(t => t.threshold > 0)];

  return (
    <div className="w-full mt-4">
      <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
        <div
          // Add a subtle pulse animation for the Champion tier to make it feel more rewarding
          className={`absolute top-0 left-0 h-full ${tierColorMap[currentTier.name]} rounded-full transition-all duration-500 ease-out ${isChampion ? 'animate-pulse' : ''}`}
          style={{ width: `${progressPercentage}%` }}
        ></div>
        {tiers.filter(t => t.threshold > 0).map(tier => {
          // Markers are positioned relative to the displayMax scale provided by the API.
          const position = (tier.threshold / displayMax) * 100;
          return (
             <div
              key={tier.name}
              className="absolute top-0 h-full w-1 bg-white/50"
              style={{ left: `${position}%` }}
              title={`${tier.name} at ${currencySymbol}${tier.threshold}`}
            ></div>
          )
        })}
      </div>
      
      {/* Aligned Markers */}
      <div className="relative mt-1 text-xs text-gray-600 h-12">
        {allMarkers.map((tier) => {
            const position = displayMax > 0 ? (tier.threshold / displayMax) * 100 : 0;

            let transform = 'translateX(-50%)';
            let alignItems = 'items-center';

            // Align the first marker to the start of the bar
            if (tier.threshold === 0) {
                transform = 'translateX(0)';
                alignItems = 'items-start';
            } 
            // Align the last marker to the end of the bar
            else if (tier.threshold === displayMax) {
                transform = 'translateX(-100%)';
                alignItems = 'items-end';
            }

            return (
                <div
                    key={tier.name}
                    className="absolute top-0"
                    style={{
                        left: `${position}%`,
                        transform: transform,
                    }}
                >
                    <div className={`flex flex-col ${alignItems}`}>
                        <span>|</span>
                        <span>{currencySymbol}{tier.threshold}</span>
                        {tier.threshold > 0 && <span className="font-bold">{tier.name}</span>}
                    </div>
                </div>
            );
        })}
      </div>
      
       {!isChampion ? (
        <p className="text-center text-sm text-gray-700 mt-4">
          You're <strong>{currencySymbol}{amountToNextTier.toFixed(2)}</strong> away from becoming a <strong>{nextTierName}</strong> member!
        </p>
      ) : (
         <p className="text-center text-sm font-semibold text-yellow-600 mt-4">
          Congratulations! You have reached the highest tier!
        </p>
      )}

    </div>
  );
};

export default TierProgress;