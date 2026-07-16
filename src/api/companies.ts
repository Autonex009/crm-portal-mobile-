// Companies resource API. Returns mock data for the skeleton.

import type { Company } from '@/types/models';
import { mockCompanies } from '@/utils/mockData';

export async function fetchCompanies(): Promise<Company[]> {
  return mockCompanies;
}

export async function fetchCompany(id: string): Promise<Company | undefined> {
  return mockCompanies.find((company) => company.id === id);
}
