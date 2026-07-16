// Billing (quotes & invoices) resource API. Returns mock data for the skeleton.

import type { BillingDoc } from '@/types/models';
import { mockBillingDocs } from '@/utils/mockData';

export async function fetchBillingDocs(): Promise<BillingDoc[]> {
  return mockBillingDocs;
}

export async function fetchBillingDoc(id: string): Promise<BillingDoc | undefined> {
  return mockBillingDocs.find((doc) => doc.id === id);
}
