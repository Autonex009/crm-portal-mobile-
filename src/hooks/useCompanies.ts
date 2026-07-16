// React Query hooks for companies.

import { useQuery } from '@tanstack/react-query';

import { fetchCompanies, fetchCompany } from '@/api/companies';

export function useCompanies() {
  return useQuery({ queryKey: ['companies'], queryFn: fetchCompanies });
}

export function useCompany(id: string) {
  return useQuery({ queryKey: ['companies', id], queryFn: () => fetchCompany(id), enabled: !!id });
}
