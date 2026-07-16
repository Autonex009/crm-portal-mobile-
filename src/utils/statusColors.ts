// Centralized color tokens for status/stage pills so every screen renders
// badges consistently. Values are hex strings usable via inline style.
//
// Palette is a refined, tasteful set drawn from the "Indigo & Slate" system:
// soft tinted backgrounds with a saturated foreground per semantic meaning.

import type { BillingDocStatus, DealStage, LeadStatus } from '@/types/models';

export interface PillColors {
  bg: string;
  fg: string;
}

const TONES = {
  slate: { bg: '#EEF1F6', fg: '#475569' },
  indigo: { bg: '#EEF0FE', fg: '#4F46E5' },
  violet: { bg: '#F1ECFE', fg: '#7C3AED' },
  amber: { bg: '#FEF3E2', fg: '#B45309' },
  emerald: { bg: '#E6F6EC', fg: '#059669' },
  rose: { bg: '#FCE9EC', fg: '#E11D48' },
  sky: { bg: '#E4F1FB', fg: '#0284C7' },
} as const;

const DEFAULT_PILL: PillColors = TONES.slate;

const LEAD_STATUS_COLORS: Record<LeadStatus, PillColors> = {
  New: TONES.sky,
  Contacted: TONES.amber,
  Qualified: TONES.emerald,
  Converted: TONES.emerald,
  Lost: TONES.rose,
};

const DEAL_STAGE_COLORS: Record<DealStage, PillColors> = {
  Discovery: TONES.sky,
  Prospect: TONES.indigo,
  Proposal: TONES.violet,
  Negotiation: TONES.amber,
  Won: TONES.emerald,
  Lost: TONES.rose,
};

const DOC_STATUS_COLORS: Record<BillingDocStatus, PillColors> = {
  Draft: TONES.slate,
  Sent: TONES.sky,
  Paid: TONES.emerald,
};

export function leadStatusColors(status: LeadStatus): PillColors {
  return LEAD_STATUS_COLORS[status] ?? DEFAULT_PILL;
}

export function dealStageColors(stage: DealStage): PillColors {
  return DEAL_STAGE_COLORS[stage] ?? DEFAULT_PILL;
}

export function docStatusColors(status: BillingDocStatus): PillColors {
  return DOC_STATUS_COLORS[status] ?? DEFAULT_PILL;
}
