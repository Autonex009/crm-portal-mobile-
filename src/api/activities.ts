// Activities resource API (timeline entries). Returns mock data for the skeleton.

import type { Activity } from '@/types/models';
import { mockActivities } from '@/utils/mockData';

export async function fetchActivities(): Promise<Activity[]> {
  return mockActivities;
}
