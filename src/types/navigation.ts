// Route param types. Expo Router generates typed routes (typedRoutes: true),
// but these named maps document the params each dynamic/modal route expects
// and are reused by navigation helpers in src/navigation/routes.ts.

import type { BillingDocKind } from './models';

export interface RouteParams {
  '/leads/[id]': { id: string };
  '/deals/[id]': { id: string };
  '/contacts/[id]': { id: string };
  '/contacts/[id]/edit': { id: string };
  '/billing/[id]': { id: string };
  '/(modals)/import': { type: 'Leads' | 'Deals' };
  '/(modals)/log-activity': { recordId: string };
}

export type ImportType = RouteParams['/(modals)/import']['type'];

export type { BillingDocKind };
