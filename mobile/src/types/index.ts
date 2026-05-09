export type Commerce = {
  id: string;
  name: string;
  category: string;
  description: string;
  logoUrl?: string | null;
  primaryColor?: string | null;
  createdAt: string;
};

export type Client = {
  id: string;
  commerceId: string;
  fullName: string;
  phone: string;
  email?: string | null;
  points: number;
  visitsCount: number;
  lastVisitAt?: string | null;
  createdAt: string;
  visits?: Visit[];
  redemptions?: RedemptionWithReward[];
};

export type Reward = {
  id: string;
  commerceId: string;
  title: string;
  description: string;
  requiredPoints: number;
  isActive: boolean;
  createdAt: string;
};

export type Visit = {
  id: string;
  clientId: string;
  commerceId: string;
  amount?: string | number | null;
  pointsEarned: number;
  createdAt: string;
};

export type Redemption = {
  id: string;
  clientId: string;
  rewardId: string;
  commerceId: string;
  pointsUsed: number;
  createdAt: string;
};

export type RedemptionWithReward = Redemption & {
  reward: Reward;
};

export type DashboardSummary = {
  commerce: Commerce;
  totalClients: number;
  totalVisits: number;
  inactiveClients: number;
  activeRewards: number;
};

export type InactiveClientAlert = {
  client: Client;
  daysSinceLastVisit: number | null;
  message: string;
};

