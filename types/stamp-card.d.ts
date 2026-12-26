/** Type-only contract for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the deferred script.
 * Detail is a state snapshot, not a setter.
 */
export type StampInk = 'coral' | 'indigo' | 'jade';
export type StampId = 'lantern' | 'moon' | 'flower' | 'fan' | 'cloud' | 'ribbon';
/** Decorative card state, not proof of attendance. Stamps are in catalog order. */
export interface StampChangeDetail { title: string; ink: StampInk; stamps: StampId[]; }
export type StampChangeEvent = CustomEvent<StampChangeDetail>;
declare global {
  interface DocumentEventMap { 'yoru-stamp-change': StampChangeEvent; }
  interface HTMLElementEventMap { 'yoru-stamp-change': StampChangeEvent; }
}
