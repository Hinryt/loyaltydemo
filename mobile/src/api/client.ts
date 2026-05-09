import type {
  Client,
  Commerce,
  DashboardSummary,
  InactiveClientAlert,
  Reward
} from "../types";

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:4000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers
    },
    ...options
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message ?? "Request failed");
  }

  return data as T;
}

export const api = {
  listCommerces: () => request<Commerce[]>("/commerces"),
  getDashboard: (commerceId: string) =>
    request<DashboardSummary>(`/commerces/${commerceId}/dashboard`),
  listClients: (commerceId: string) =>
    request<Client[]>(`/commerces/${commerceId}/clients`),
  getClient: (clientId: string) => request<Client>(`/clients/${clientId}`),
  listRewards: (commerceId: string) =>
    request<Reward[]>(`/commerces/${commerceId}/rewards`),
  registerVisit: (clientId: string, pointsEarned = 10) =>
    request<{ client: Client }>(`/clients/${clientId}/visits`, {
      method: "POST",
      body: JSON.stringify({ pointsEarned })
    }),
  redeemReward: (clientId: string, rewardId: string) =>
    request<{ client: Client }>(`/clients/${clientId}/redeem/${rewardId}`, {
      method: "POST"
    }),
  listInactiveAlerts: (commerceId: string) =>
    request<{ days: number; alerts: InactiveClientAlert[] }>(
      `/commerces/${commerceId}/alerts/inactive-clients?days=30`
    )
};

