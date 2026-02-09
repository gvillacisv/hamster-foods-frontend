export type TierName = 'Champion' | 'Loyal' | 'Rookie' | 'No Tier';

export interface TierLevel {
  name: TierName;
  threshold: number;
  color: string;
}

export interface TierHistoryItem {
  id: string;
  tier: TierName;
  date: string;
  totalAtChange: number;
  changeReason?: 'TRANSACTION' | 'EXPIRATION';
}

export interface CustomerData {
  customerId: string;
  customerName: string;
  currentTier: TierName;
  currentTotal: number;
  displayCurrency: string;
  amountToNextTier: number;
  nextTier: TierName | null;
  overallProgressPercentage: number;
  topTierThreshold: number;
  tierHistory: TierHistoryItem[];
}