// Placeholder seed data mirroring the wireframe. This exists solely so the
// skeleton screens render realistic rows. Replace with real API data later
// (see src/api/*, src/hooks/*).

import type {
  Activity,
  BillingDoc,
  Company,
  Contact,
  Deal,
  Lead,
} from '@/types/models';

export const mockCompanies: Company[] = [
  { id: 'co1', name: 'Acme Corp', industry: '—', domain: '—', initials: 'AC' },
  { id: 'co2', name: 'amazon', industry: 'Technology', domain: '—', initials: 'A' },
  { id: 'co3', name: 'Test', industry: 'Technology', domain: 'Test.com', initials: 'T' },
  { id: 'co4', name: 'test-company-2', industry: 'Technology', domain: 'youtube.com', initials: 'T' },
];

export const mockContacts: Contact[] = [
  {
    id: 'c1',
    name: 'john doe',
    company: 'test-company-2',
    title: 'Intern',
    email: 'johndoe@gmail.com',
    phone: '+1 (345) 234 2132',
    initials: 'JD',
  },
  {
    id: 'c2',
    name: 'test-first-name test-last-name',
    company: 'Test',
    title: 'CFO of test',
    email: 'test@email.com',
    phone: '+1 123365756',
    initials: 'TT',
  },
];

export const mockLeads: Lead[] = [
  {
    id: 'l1',
    name: 'Rahul Verma',
    title: 'Head of Sales',
    company: 'Globex',
    location: 'Pune',
    contact: 'rahul@globex.com',
    interest: 'Analytics dashboard',
    status: 'Contacted',
    followup: 'Jul 28, 2026',
  },
  {
    id: 'l2',
    name: 'Priya Varma',
    title: 'VP Engineering',
    company: 'Acme Corp',
    location: 'Bengaluru',
    contact: 'priya@acme.com',
    interest: 'Workflow automation',
    status: 'New',
    followup: 'Aug 1, 2026',
  },
  {
    id: 'l3',
    name: 'testlead2',
    title: '—',
    company: '—',
    location: '—',
    contact: '—',
    interest: '—',
    status: 'Qualified',
    followup: '—',
  },
  {
    id: 'l4',
    name: 'lead-2',
    title: 'Senior Engineer',
    company: 'Test',
    location: '—',
    contact: '—',
    interest: 'bitcoin mining',
    status: 'New',
    followup: '—',
  },
  {
    id: 'l5',
    name: 'test-lead-name',
    title: 'test-job-title',
    company: 'Test',
    location: '—',
    contact: 'test@email.com',
    interest: '—',
    status: 'Qualified',
    followup: 'Jul 23, 2026',
  },
];

export const mockDeals: Deal[] = [
  {
    id: 'd1',
    name: 'Globex Analytics Suite',
    company: 'Globex',
    contact: 'Rahul Verma',
    value: '₹12,00,000',
    prob: '30%',
    close: 'Aug 20, 2026',
    stage: 'Discovery',
    product: 'Analytics dashboard',
  },
  {
    id: 'd2',
    name: 'Acme Workflow Platform',
    company: 'Acme Corp',
    contact: 'Priya Varma',
    value: '₹8,50,000',
    prob: '40%',
    close: 'Aug 5, 2026',
    stage: 'Prospect',
    product: 'Workflow automation',
  },
  {
    id: 'd3',
    name: 'amazon Cloud Migration',
    company: 'amazon',
    contact: '—',
    value: '₹45,00,000',
    prob: '55%',
    close: 'Jul 30, 2026',
    stage: 'Proposal',
    product: 'Cloud migration',
  },
  {
    id: 'd4',
    name: 'test2',
    company: 'Test',
    contact: 'test-first-name',
    value: '₹0',
    prob: '20%',
    close: 'Jul 18, 2026',
    stage: 'Negotiation',
    product: 'gpu mining',
  },
  {
    id: 'd5',
    name: 'test-deal-name',
    company: 'Test',
    contact: 'test-first-name',
    value: '₹1,00,00,000',
    prob: '100%',
    close: 'Jul 15, 2026',
    stage: 'Won',
    product: '—',
  },
];

export const mockActivities: Activity[] = [
  {
    id: 'a1',
    type: 'meeting',
    actor: 'Karan Paigude',
    action: 'scheduled a meeting',
    text: 'test-meeting-log',
    date: 'Jul 15, 2026 · 3:00 PM',
  },
  {
    id: 'a2',
    type: 'call',
    actor: 'Karan Paigude',
    action: 'logged a call',
    text: 'test-call-log',
    date: 'Jul 12, 2026 · 11:20 AM',
  },
  {
    id: 'a3',
    type: 'email',
    actor: 'Karan Paigude',
    action: 'sent an email',
    text: 'test-email-log',
    date: 'Jul 10, 2026 · 9:05 AM',
  },
  {
    id: 'a4',
    type: 'note',
    actor: 'Karan Paigude',
    action: 'left a note',
    text: 'test-note-log',
    date: 'Jul 8, 2026 · 4:45 PM',
  },
];

export const mockBillingDocs: BillingDoc[] = [
  { id: 'QT-1001', kind: 'quote', deal: 'test-deal-name', company: 'Test', amount: '₹1,00,00,000', status: 'Sent' },
  { id: 'QT-1002', kind: 'quote', deal: 'test2', company: 'Test', amount: '₹0', status: 'Draft' },
  { id: 'IN-2001', kind: 'invoice', deal: 'test-deal-name', company: 'Test', amount: '₹1,00,00,000', status: 'Paid' },
  { id: 'IN-2002', kind: 'invoice', deal: 'test2', company: 'Test', amount: '₹0', status: 'Draft' },
];
