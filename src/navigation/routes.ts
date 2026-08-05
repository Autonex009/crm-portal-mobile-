// Typed route path helpers. Centralizes href construction so screens don't
// hand-build path strings. Compatible with Expo Router's typed routes.

import type { Href } from 'expo-router';

import type { ImportType } from '@/types/navigation';

export const routes = {
  dashboard: '/' as Href,
  billing: '/billing' as Href,
  more: '/more' as Href,
  settings: '/settings' as Href,

  leads: '/leads' as Href,
  leadDetail: (id: string) => (`/leads/${id}` as Href),

  deals: '/deals' as Href,
  dealDetail: (id: string) => (`/deals/${id}` as Href),

  contacts: '/contacts' as Href,
  contactDetail: (id: string) => (`/contacts/${id}` as Href),
  editContact: (id: string) => (`/contacts/${id}/edit` as Href),

  companies: '/companies' as Href,
  companyDetail: (id: string) => (`/companies/${id}` as Href),
  docDetail: (id: string) => (`/billing/${id}` as Href),

  addLead: '/add-lead' as Href,
  addDeal: '/add-deal' as Href,
  addContact: '/add-contact' as Href,
  addCompany: '/add-company' as Href,
  import: (type: ImportType) => (`/import?type=${type}` as Href),
  logActivity: (recordId: string) => (`/log-activity?recordId=${recordId}` as Href),
} as const;
