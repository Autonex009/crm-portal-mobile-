// Deals resource API. Returns mock data for the skeleton.

import type { Deal } from '@/types/models';
import { mockDeals } from '@/utils/mockData';

export async function fetchDeals(): Promise<Deal[]> {
  return mockDeals;
}

export async function fetchDeal(id: string): Promise<Deal | undefined> {
  return mockDeals.find((deal) => deal.id === id);
}
