// Leads resource API. Currently returns mock data; swap the bodies for real
// apiClient calls (e.g. `apiClient.get('/leads')`) when the backend is ready.

import type { Lead } from '@/types/models';
import { mockLeads } from '@/utils/mockData';

export async function fetchLeads(): Promise<Lead[]> {
  return mockLeads;
}

export async function fetchLead(id: string): Promise<Lead | undefined> {
  return mockLeads.find((lead) => lead.id === id);
}
