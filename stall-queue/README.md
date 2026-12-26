# Stall Queue / Festival Ticket Counter

[Standalone component](index.html) · [Runtime](stall-queue.js) · [Stylesheet](stall-queue.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#stall`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="stall-queue.css">
<!-- Copy the full host markup with id="stall" from index.html. -->
<script>
document.addEventListener('yoru-queue-change', event => {
  if (event.target.id !== 'stall') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="stall-queue.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`yoru-queue-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| waiting | Array of numeric ticket IDs in FIFO service order. |
| served | Array of numeric ticket IDs in order of service. |
| nextTicket | Number next never-issued ticket ID within current example session. |
| capacity | Number fixed six waiting positions. |

## Control behavior

### FIFO ticket model

Start waiting1,2,3, served empty, next4. Issue appends the next ID and increments counter if waiting has room; capacity6 applies only waiting, not total issue history. Serve removes first waiting ticket and pushes onto served, never skipping based on visible position. Undo serve pops latest served and unshifts to front waiting when there is space, does not decrement next id. If waiting full, both Issue and Undo are disabled even if served history exists; Serve frees space. If no waiting, Serve disabled; if no served, Undo disabled. Reset discards local history and returns initial queue/next. Numeric IDs displayed padded at least three digits (1→001), not truncated if bigger. No physical queue system, customer record, identity, waiting-time estimator, persistence, network or notification service.

For example issue4,5,6 fills all slots. Serving1 then issuing7 fills waiting and prevents undo of ticket1. Serve ticket2 (room now exists), undo puts2 first and latest served returns1. The next issue remains8; undo is service reversal only, not issuance cancellation. Served count reflects current local history, so it can decline when undo. The software does not support arbitrary ticket cancellation or selecting a non-first customer.

### Required host and event wiring

Keep #queue empty generated list, #last output, #served, #waiting, #issue, #serve, #undo, #reset, #status, #speech. Each render replaces six visible ticket slots, always showing six capacity positions with role listitem and NEXT/WAITING/EMPTY text; each slot data-filled string. The number/hint displays actual ticket or dot/available. Buttons have real native disabled state and explicit event handler guards. Use supported native controls, e.g. click enabled #serve and listen for current event; do not remove a list DOM node to represent service. Each render dispatches fresh copied arrays initial/issue/serve/undo/reset; disabled guarded actions don't dispatch. No separate serving or queue injection API. The event nextTicket is future issuance identifier, not front ticket; front is waiting[0].

### Accessibility and visual response

Native controls support Tab and activation; list item text identifies ticket number and position rather than relying on ticket coloration. #last displays last served ID or dash; #served count, #waiting occupancy and status make queue state explicit. Speech names next ticket or clear counter. Actual status describes issued/served/returned ID after action. No announced real person or identifying details. Keep text and button disabled states when embedding; reduced-motion presentation does not affect model. Unlike a real queue display, it doesn't automatically announce updates externally or notify customers.

### Troubleshooting

If undo disabled while served count positive, waiting capacity is full; serve first to open a position. If no waiting and served history exists, Undo may still return last served ticket. If issuing new ticket after undo gives higher number not same served number, expected counter remains monotonic until reset. #last falls back previous served when undo removes newest; if all served undone, dash. Six slot elements remain even when empty because placeholders represent capacity; count waiting array or data-filled true, not DOM count. A host that edits visible text won't change actual queue state. This is reversible fictional ticket scheduling; no actual customer service, booking or irreversible transaction. Real event operations must use authorized queue records and proper service rules.

## Verification

The existing [component-specific browser test](../tools/test-queue.cjs) contains assertions for:

- Initial six slots/three waiting, issue fills; disabled full Issue.
- Serve001, issue full and undo blocked; serve002 then undo puts002 at first and last001.
- Reset restores sample; art decode, viewport and page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world event or financial verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/yoru-stall-queue`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [festival-stallkeeper.webp](assets/festival-stallkeeper.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
