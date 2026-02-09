import type { TierLevel, TierName } from './types';
import React from 'react';
import ChampionIcon from './components/icons/ChampionIcon';
import LoyalIcon from './components/icons/LoyalIcon';
import RookieIcon from './components/icons/RookieIcon';
import NoTierIcon from './components/icons/NoTierIcon';

export const TIERS: TierLevel[] = [
  {
    name: 'No Tier',
    threshold: 0,
    color: 'text-gray-500',
  },
  {
    name: 'Rookie',
    threshold: 7,
    color: 'text-green-500',
  },
  {
    name: 'Loyal',
    threshold: 15,
    color: 'text-blue-500',
  },
  {
    name: 'Champion',
    threshold: 23,
    color: 'text-yellow-500',
  },
];

export const TIER_ICONS: { [key in TierName]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  'Champion': ChampionIcon,
  'Loyal': LoyalIcon,
  'Rookie': RookieIcon,
  'No Tier': NoTierIcon,
};

export const CURRENCY_SYMBOLS: { [key: string]: string } = {
  EUR: '€',
  USD: '$',
  GBP: '£',
};