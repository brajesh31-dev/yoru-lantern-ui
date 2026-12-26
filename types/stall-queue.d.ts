/** Type-only contract for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the deferred script.
 * Detail is a state snapshot, not a setter.
 */
/** Local ticket model; waiting is FIFO, served preserves chronological service order. */
export interface QueueChangeDetail { waiting: number[]; served: number[]; nextTicket: number; capacity: 6; }
export type QueueChangeEvent = CustomEvent<QueueChangeDetail>;
declare global {
  interface DocumentEventMap { 'yoru-queue-change': QueueChangeEvent; }
  interface HTMLElementEventMap { 'yoru-queue-change': QueueChangeEvent; }
}
