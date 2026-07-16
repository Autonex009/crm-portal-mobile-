// React Query hooks for billing documents (quotes & invoices).

import { useQuery } from '@tanstack/react-query';

import { fetchBillingDoc, fetchBillingDocs } from '@/api/billing';

export function useBillingDocs() {
  return useQuery({ queryKey: ['billing'], queryFn: fetchBillingDocs });
}

export function useBillingDoc(id: string) {
  return useQuery({ queryKey: ['billing', id], queryFn: () => fetchBillingDoc(id), enabled: !!id });
}
