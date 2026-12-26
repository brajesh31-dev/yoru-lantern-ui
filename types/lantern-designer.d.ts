/** Type-only contract for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the deferred script.
 * Detail is a state snapshot, not a setter.
 */
export type LanternShape = 'round' | 'cylinder' | 'oval';
export type LanternPattern = 'ribs' | 'wave' | 'dots';
/** Color is native hex color value; both brightness fields are percentages. */
export interface LanternChangeDetail { shape: LanternShape; color: string; pattern: LanternPattern; brightness: number; lit: boolean; effectiveBrightness: number; }
export type LanternChangeEvent = CustomEvent<LanternChangeDetail>;
declare global {
  interface DocumentEventMap { 'yoru-lantern-change': LanternChangeEvent; }
  interface HTMLElementEventMap { 'yoru-lantern-change': LanternChangeEvent; }
}
