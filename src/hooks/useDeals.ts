// React Query hooks for deals.

import { useQuery } from '@tanstack/react-query';

import { fetchDeal, fetchDeals } from '@/api/deals';

export function useDeals() {
  return useQuery({ queryKey: ['deals'], queryFn: fetchDeals });
}

export function useDeal(id: string) {
  return useQuery({ queryKey: ['deals', id], queryFn: () => fetchDeal(id), enabled: !!id });
}
