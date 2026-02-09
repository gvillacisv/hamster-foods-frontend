import React from 'react';
import type { TierLevel } from '../types';
import { TIER_ICONS } from '../constants';

interface TierDisplayProps {
  tier: TierLevel;
}

const TierDisplay: React.FC<TierDisplayProps> = ({ tier }) => {
  const Icon = TIER_ICONS[tier.name];

  return (
    <div className="text-center mb-6">
      <div className="flex flex-col items-center">
        <div className={`w-24 h-24 ${tier.color}`}>
          <Icon />
        </div>
        <h2 className="text-4xl font-extrabold mt-2">
          You are a <span className={tier.color}>{tier.name}</span> member!
        </h2>
      </div>
    </div>
  );
};

export default TierDisplay;