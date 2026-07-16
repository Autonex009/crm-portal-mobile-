// Domain models for the CRM. Shapes mirror the wireframe; these are the
// single source of truth for records rendered across screens.

export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Converted' | 'Lost';

export type DealStage =
  | 'Discovery'
  | 'Prospect'
  | 'Proposal'
  | 'Negotiation'
  | 'Won'
  | 'Lost';

export type ActivityType = 'note' | 'call' | 'email' | 'meeting';

export type BillingDocKind = 'quote' | 'invoice';

export type BillingDocStatus = 'Draft' | 'Sent' | 'Paid';

export interface Company {
  id: string;
  name: string;
  industry: string;
  domain: string;
  initials: string;
}

export interface Contact {
  id: string;
  name: string;
  company: string;
  title: string;
  email: string;
  phone: string;
  initials: string;
  archived?: boolean;
}

export interface Lead {
  id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  contact: string;
  interest: string;
  status: LeadStatus;
  followup: string;
}

export interface Deal {
  id: string;
  name: string;
  company: string;
  contact: string;
  value: string;
  prob: string;
  close: string;
  stage: DealStage;
  product: string;
}

export interface Activity {
  id: string;
  type: ActivityType;
  actor: string;
  action: string;
  text: string;
  date: string;
}

export interface BillingDoc {
  id: string;
  kind: BillingDocKind;
  deal: string;
  company: string;
  amount: string;
  status: BillingDocStatus;
}
