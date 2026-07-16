// React Query hooks for contacts.

import { useQuery } from '@tanstack/react-query';

import { fetchContact, fetchContacts } from '@/api/contacts';

export function useContacts() {
  return useQuery({ queryKey: ['contacts'], queryFn: fetchContacts });
}

export function useContact(id: string) {
  return useQuery({ queryKey: ['contacts', id], queryFn: () => fetchContact(id), enabled: !!id });
}
