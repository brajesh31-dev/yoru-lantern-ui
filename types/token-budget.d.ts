/** Type-only contract for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the deferred script.
 * Detail is a state snapshot, not a setter.
 */
export interface PurseEntry { name: string; cost: number; }
/** Amounts are fictional tokens, not currency or transfers. */
export interface PurseChangeDetail { budget: number; spent: number; remaining: number; ledger: PurseEntry[]; }
export type PurseChangeEvent = CustomEvent<PurseChangeDetail>;
declare global {
  interface DocumentEventMap { 'yoru-purse-change': PurseChangeEvent; }
  interface HTMLElementEventMap { 'yoru-purse-change': PurseChangeEvent; }
}
