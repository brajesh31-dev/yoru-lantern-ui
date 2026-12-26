# Festival Itinerary / Program Timeline

[Standalone component](index.html) · [Runtime](festival-itinerary.js) · [Stylesheet](festival-itinerary.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#parade`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="festival-itinerary.css">
<!-- Copy the full host markup with id="parade" from index.html. -->
<script>
document.addEventListener('yoru-itinerary-change', event => {
  if (event.target.id !== 'parade') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="festival-itinerary.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`yoru-itinerary-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| selected | Array of {name:string,start:string,end:string}, sorted by starting time. |
| overlaps | Array of {a:string,b:string,minutes:number} where positive interval overlap exists. |
| selectedMinutes | Number sum of chosen event durations including overlap. |
| uniqueMinutes | Number union of all chosen time intervals, excluding gaps/duplicate overlap. |

## Control behavior

### Three-hour fictional program

Six fixed events use minutes after18:00: Lantern craft0–35, Folk music20–65, Story circle45–80, Dance stage80–120, Lantern walk105–145, Closing bells155–180. These names are fictional calendar labels, not actual bookings, performances or any music supplied. Selected initially Lantern craft, Dance stage and Closing bells with sum100 min and union100. Checking Folk music adds45 selected minutes but overlaps15 with Lantern craft; sum145, unique130. Adding Story circle to these four selected events adds35 selected minutes and overlaps Folk music by20; sum180 and unique145. Every pair calculated independently using min(endA,endB)−max(startA,startB) and included only if strictly positive. Events touching endpoints (Story circle end80 and Dance stage start80) don't conflict. This ignores travel time, queue, seating, booking or capacity.

Union duration sorts chosen intervals by start and counts each not yet covered interval segment using latest end; when no prior coverage in gap only event duration counts. It does not simply subtract each overlap pair (triple overlap would be double counted by that shortcut), although sample schedule may not demonstrate all triple cases. Unique minutes measure time covered, not time between first and last including breaks, or actual walking time. Empty selection returns0 for both and no overlaps.

### Native configuration and event wiring

Retain empty #events and #lanes containers, #count, #sum/#unique outputs, #conflict-list, #status, #speech, #reset and #clear. Script creates six label.event with native checkbox aria-label exact name, title and HH:MM start–end. Native change updates chosen Set. Lane list rebuilt per render, start/width proportional to fixed180 min schedule, and time labels actual formatted strings. Label and lane each get data-conflict if selected event in overlap set; label also data-selected. Reset restores indices0/3/5 baseline; Clear empties all choices with no history. Every render emits exact selected array, overlapping pair names and counts. Use actual generated checkbox events to adapt native host; no public setSchedule, editTime, addEvent or external calendar API.

### Visual/accessibility and troubleshooting

Native checkboxes offer Tab/Space; textual lane names and times plus conflict list and summed/unique outputs convey actual program without reading colored bars. The status counts overlapping pairs or no overlap/no selection; narrative encourages checking overlapping choices. Color conflict is not sole indicator; preserve pair descriptions. Reduced-motion does not change conflict calculations. If selected minutes > unique, at least some time duplicates but pair count is separate. If no conflict for end-to-start same time, correct zero-duration intersection. If lane width seems small despite selected count, each is proportional to actual event duration, not selected total. Clear doesn't remove fixed events; reset restores sample selections. A long gap doesn't inflate unique duration. No time-zone or date conversion; format uses fixed evening hour18 and minute offsets. Real itinerary requires actual event time, transport/accessibility margins and venue availability verified separately. This UI does not create reservations or play music.

## Verification

The existing [component-specific browser test](../tools/test-itinerary.cjs) contains assertions for:

- Default selected and unique100; choices exercise overlap counts and union130/145.
- Conflict labels/count, Clear gives zero lanes, Reset returns100/no conflicts.
- Artwork decode, viewport and page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world event or financial verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/yoru-festival-itinerary`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [program-visitor.webp](assets/program-visitor.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
