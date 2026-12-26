/** Type-only contract for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the deferred script.
 * Detail is a state snapshot, not a setter.
 */
export type WishTint = 'coral' | 'gold' | 'jade' | 'lilac';
export interface WishTag { id: number; note: string; tint: WishTint; }
/** Local session snapshots. Editing a draft does not dispatch until committed. */
export interface WishesChangeDetail { tags: WishTag[]; capacity: 12; }
export type WishesChangeEvent = CustomEvent<WishesChangeDetail>;
declare global {
  interface DocumentEventMap { 'yoru-wishes-change': WishesChangeEvent; }
  interface HTMLElementEventMap { 'yoru-wishes-change': WishesChangeEvent; }
}
