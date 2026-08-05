import { create } from 'zustand';
import type { Activity, BillingDoc, Company, Contact, Deal, Lead, DealStage, LeadStatus } from '@/types/models';
import {
  mockCompanies,
  mockContacts,
  mockDeals,
  mockLeads,
  mockActivities,
  mockBillingDocs,
} from '@/utils/mockData';

interface CRMState {
  companies: Company[];
  contacts: Contact[];
  leads: Lead[];
  deals: Deal[];
  activities: Activity[];
  billingDocs: BillingDoc[];

  // Actions
  addLead: (lead: Omit<Lead, 'id'>) => Lead;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  convertLeadToDeal: (leadId: string, dealName: string, dealValue: string) => Deal;

  addDeal: (deal: Omit<Deal, 'id'>) => Deal;
  updateDealStage: (id: string, stage: DealStage) => void;
  deleteDeal: (id: string) => void;

  addContact: (contact: Omit<Contact, 'id'>) => Contact;
  updateContact: (id: string, updates: Partial<Contact>) => void;
  deleteContact: (id: string) => void;

  addCompany: (company: Omit<Company, 'id'>) => Company;
  deleteCompany: (id: string) => void;

  logActivity: (activity: Omit<Activity, 'id' | 'date'>) => Activity;
  addActivity: (activity: Omit<Activity, 'id' | 'date'>) => Activity;
  addBillingDoc: (doc: Omit<BillingDoc, 'id'>) => BillingDoc;
}

export const useCRMStore = create<CRMState>((set, get) => ({
  companies: mockCompanies,
  contacts: mockContacts,
  leads: mockLeads,
  deals: mockDeals,
  activities: mockActivities,
  billingDocs: mockBillingDocs,

  addLead: (leadData) => {
    const id = `l${Date.now()}`;
    const newLead: Lead = { ...leadData, id };
    set((state) => ({ leads: [newLead, ...state.leads] }));
    return newLead;
  },

  updateLead: (id, updates) => {
    set((state) => ({
      leads: state.leads.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    }));
  },

  deleteLead: (id) => {
    set((state) => ({
      leads: state.leads.filter((item) => item.id !== id),
    }));
  },

  convertLeadToDeal: (leadId, dealName, dealValue) => {
    const lead = get().leads.find((l) => l.id === leadId);
    const newDeal: Deal = {
      id: `d${Date.now()}`,
      name: dealName || `${lead?.company || 'Lead'} Expansion`,
      company: lead?.company || 'Unknown',
      contact: lead?.name || 'Unknown',
      value: dealValue || '₹5,00,000',
      prob: '30%',
      close: 'Aug 30, 2026',
      stage: 'Discovery',
      product: lead?.interest || 'Consulting',
    };

    set((state) => ({
      deals: [newDeal, ...state.deals],
      leads: state.leads.map((item) =>
        item.id === leadId ? { ...item, status: 'Converted' as LeadStatus } : item
      ),
    }));

    return newDeal;
  },

  addDeal: (dealData) => {
    const id = `d${Date.now()}`;
    const newDeal: Deal = { ...dealData, id };
    set((state) => ({ deals: [newDeal, ...state.deals] }));
    return newDeal;
  },

  updateDealStage: (id, stage) => {
    const probMap: Record<DealStage, string> = {
      Discovery: '20%',
      Prospect: '40%',
      Proposal: '60%',
      Negotiation: '80%',
      Won: '100%',
      Lost: '0%',
    };

    set((state) => ({
      deals: state.deals.map((item) =>
        item.id === id ? { ...item, stage, prob: probMap[stage] ?? item.prob } : item
      ),
    }));
  },

  deleteDeal: (id) => {
    set((state) => ({
      deals: state.deals.filter((item) => item.id !== id),
    }));
  },

  addContact: (contactData) => {
    const id = `c${Date.now()}`;
    const initials = contactData.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const newContact: Contact = { ...contactData, id, initials: initials || 'CN' };
    set((state) => ({ contacts: [newContact, ...state.contacts] }));
    return newContact;
  },

  updateContact: (id, updates) => {
    set((state) => ({
      contacts: state.contacts.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    }));
  },

  deleteContact: (id) => {
    set((state) => ({
      contacts: state.contacts.filter((item) => item.id !== id),
    }));
  },

  addCompany: (companyData) => {
    const id = `co${Date.now()}`;
    const initials = companyData.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const newCompany: Company = { ...companyData, id, initials: initials || 'CO' };
    set((state) => ({ companies: [newCompany, ...state.companies] }));
    return newCompany;
  },

  deleteCompany: (id) => {
    set((state) => ({
      companies: state.companies.filter((item) => item.id !== id),
    }));
  },

  logActivity: (activityData) => {
    const id = `a${Date.now()}`;
    const now = new Date();
    const dateStr = `${now.toLocaleString('default', { month: 'short' })} ${now.getDate()}, ${now.getFullYear()} · ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

    const newActivity: Activity = { ...activityData, id, date: dateStr };
    set((state) => ({ activities: [newActivity, ...state.activities] }));
    return newActivity;
  },

  addActivity: (activityData) => {
    return get().logActivity(activityData);
  },

  addBillingDoc: (docData) => {
    const prefix = docData.kind === 'quote' ? 'QT' : 'IN';
    const id = `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newDoc: BillingDoc = { ...docData, id };
    set((state) => ({ billingDocs: [newDoc, ...state.billingDocs] }));
    return newDoc;
  },
}));
