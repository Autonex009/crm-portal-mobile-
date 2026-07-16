// Global UI state (Zustand). Holds ephemeral view state that several screens
// share: active list filters/tabs and theme override. Sheet/modal presentation
// itself is handled by Expo Router modal routes, not here.

import { create } from 'zustand';

import type { BillingDocKind, DealStage, LeadStatus } from '@/types/models';

export type LeadFilter = 'All' | LeadStatus;
export type DealStageFilter = 'All' | DealStage;
export type ContactView = 'Active' | 'Archived';

interface UIState {
  leadFilter: LeadFilter;
  dealStageFilter: DealStageFilter;
  contactView: ContactView;
  billingTab: BillingDocKind;
  tabBarVisible: boolean;
  setLeadFilter: (filter: LeadFilter) => void;
  setDealStageFilter: (stage: DealStageFilter) => void;
  setContactView: (view: ContactView) => void;
  setBillingTab: (tab: BillingDocKind) => void;
  setTabBarVisible: (visible: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  leadFilter: 'All',
  dealStageFilter: 'All',
  contactView: 'Active',
  billingTab: 'quote',
  tabBarVisible: true,
  setLeadFilter: (leadFilter) => set({ leadFilter }),
  setDealStageFilter: (dealStageFilter) => set({ dealStageFilter }),
  setContactView: (contactView) => set({ contactView }),
  setBillingTab: (billingTab) => set({ billingTab }),
  setTabBarVisible: (tabBarVisible) => set({ tabBarVisible }),
}));
