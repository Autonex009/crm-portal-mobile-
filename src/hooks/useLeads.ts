// React Query hooks for leads.

import { useQuery } from '@tanstack/react-query';

import { fetchLead, fetchLeads } from '@/api/leads';

export function useLeads() {
  return useQuery({ queryKey: ['leads'], queryFn: fetchLeads });
}

export function useLead(id: string) {
  return useQuery({ queryKey: ['leads', id], queryFn: () => fetchLead(id), enabled: !!id });
}
