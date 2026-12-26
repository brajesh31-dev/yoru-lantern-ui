/** Type-only contract for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the deferred script.
 * Detail is a state snapshot, not a setter.
 */
export interface FestivalEvent { name: string; start: string; end: string; }
export interface ItineraryOverlap { a: string; b: string; minutes: number; }
/** Fictional event plan; selectedMinutes includes overlap, uniqueMinutes counts union of time intervals. */
export interface ItineraryChangeDetail { selected: FestivalEvent[]; overlaps: ItineraryOverlap[]; selectedMinutes: number; uniqueMinutes: number; }
export type ItineraryChangeEvent = CustomEvent<ItineraryChangeDetail>;
declare global {
  interface DocumentEventMap { 'yoru-itinerary-change': ItineraryChangeEvent; }
  interface HTMLElementEventMap { 'yoru-itinerary-change': ItineraryChangeEvent; }
}
