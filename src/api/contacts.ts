// Contacts resource API. Returns mock data for the skeleton.

import type { Contact } from '@/types/models';
import { mockContacts } from '@/utils/mockData';

export async function fetchContacts(): Promise<Contact[]> {
  return mockContacts;
}

export async function fetchContact(id: string): Promise<Contact | undefined> {
  return mockContacts.find((contact) => contact.id === id);
}
