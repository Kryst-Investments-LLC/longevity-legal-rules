export type Jurisdiction = 'au' | 'br' | 'ca' | 'eu' | 'in' | 'uk' | 'us';

export const SUPPORTED_JURISDICTIONS: ReadonlyArray<Jurisdiction>;

export interface LegalRuleSet {
  jurisdiction: string;
  version: string;
  [key: string]: unknown;
}

export function listJurisdictions(): Jurisdiction[];
export function loadJurisdiction(jurisdiction: string): LegalRuleSet;
export function loadAll(): Record<Jurisdiction, LegalRuleSet>;
export function getSchema(): Record<string, unknown>;
