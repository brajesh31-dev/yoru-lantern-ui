# Wish Tags / Personal Note Arch

[Standalone component](index.html) · [Runtime](wish-tags.js) · [Stylesheet](wish-tags.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#wishes`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="wish-tags.css">
<!-- Copy the full host markup with id="wishes" from index.html. -->
<script>
document.addEventListener('yoru-wishes-change', event => {
  if (event.target.id !== 'wishes') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="wish-tags.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`yoru-wishes-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| tags | Array of copied {id:number,note:string,tint:string} in current display order. |
| capacity | Number fixed12. |

## Control behavior

### Note lifecycle and local state

Initially two short fictional seed notes; IDs1 and2, next3. Create a new nonempty trimmed note linked to selected tint coral/gold/jade/lilac, assigns increasing numeric id and appends to tags. Each note maxlength140 in actual textarea; displayed length uses JavaScript string length (UTF-16 code units) of raw entry, whereas saved note trimmed. Capacity12 current tags. At full capacity new submit disabled but editing existing available. Editing is separate local state edit id; Edit populates note/tint, changes submit label Save tag and shows Cancel button. Save changes existing tag text/tint rather than creating new id. Cancel clears form and editing mode without writing. Remove saves deleted record with original position on removed stack, deletes it, and resets form if editing that tag. Undo pops most recent deletion, reinserts at original index capped by current length, only if capacity available. New additions don't clear deleted history; Undo is deletion recovery, not reverting an edit. There is no full Reset or durable note storage; reload restores two samples.

### Actual native host and event model

Keep #form containing #note required textarea maxlength140, #tint select, #submit button, #cancel initially hidden, #length, #form-status, #tags dynamic list, #count, #export, #undo, #status, #speech. The runtime rebuilds article.tag per saved record with textContent (no user-note HTML injection), tag id padded to two digits, data-tint, and native Edit/Remove buttons labelled Edit tag 3/Remove tag3 etc. Edit loads selected entry and focus moves to note; removing focuses Undo; successful submit resets form and focuses note. Empty trimmed notes rejected with specific form-status. Typing updates raw length and clears form-status but doesn't dispatch saved snapshot until actual submit. Edit start/cancel also do not change stored data or trigger saved event. Each render sends complete current tag copies including initial, create, edit, deletion, undo, but not form draft or deleted history. A host should not log or transmit personal notes automatically.

### Text export and access

Export disabled when empty. Existing action formats all current notes in display order: TAG plus padded id and tint in parentheses, newline, actual note, blank line between entries, final newline. Uses UTF-8 text Blob, temporary anchor with filename yoru-wish-tags.txt and object URL revocation after one second. The status reports downloaded after browser request, not verified save or external delivery. Export omits draft/removed entries and does not publish online. Text uses literal content, so review private data and avoid sharing sensitive wishes without user authorization. No file generation or download executed by this documentation pass.

Native textarea, tint select, buttons and labelled controls enable keyboard actions. Tag data-tint is visual, textual note and numeric id provide meaning independently. Count and status communicate changes, speech communicates current number, and disabled undo at full guards capacity. Reduced-motion styling retains actual note data.

### Troubleshooting and limits

If Create disabled at twelve, edit one current tag or remove a tag. Undo may remain disabled when full even with removed history; remove or otherwise free slot. Edit does not restore prior text via Undo, which applies only deletion; cancel before saving to preserve existing note. If note visually entered but export excludes it, save before export. Whitespace-only note rejected despite character count>0. If new tag IDs skip after removals, expected counter doesn't reuse them. Removing current edit resets draft; removing another leaves editing intact. No identity, message transmission, security backup or synchronization; browser page can still be accessed by host scripts. Store or share only deliberately authorized note contents, and don't regard the artwork as consent to publicize personal text.

## Verification

The existing [component-specific browser test](../tools/test-wishes.cjs) contains assertions for:

- Add third Jade tag, edit selected note/tint, remove and restore.
- Export text filename and exact edited text record, artwork decode, viewport fit and page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world event or financial verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/yoru-wish-tags`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [wish-tag-visitor.webp](assets/wish-tag-visitor.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
