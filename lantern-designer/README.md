# Lantern Designer / Paper Glow

[Standalone component](index.html) · [Runtime](lantern-designer.js) · [Stylesheet](lantern-designer.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#lantern`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="lantern-designer.css">
<!-- Copy the full host markup with id="lantern" from index.html. -->
<script>
document.addEventListener('yoru-lantern-change', event => {
  if (event.target.id !== 'lantern') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="lantern-designer.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`yoru-lantern-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| shape | String round, cylinder or oval. |
| color | Native color input hex string. |
| pattern | String ribs, wave or dots. |
| brightness | Number requested percentage 0–100. |
| lit | Boolean switch intent independent of brightness. |
| effectiveBrightness | Number requested brightness while lit; otherwise 0. |

## Control behavior

### Paper-lantern model and independent controls

Default round paper lantern with coral color #ef9665, ribs and brightness70, light switch on. Three shapes (round/cylinder/oval), paper patterns (ribs/wave/dots), native color and brightness control configure one paper lantern. Four supplied named swatches choose coral, gold, jade or lilac; custom color via native picker can be any valid native hex. The data-color button state is matched to exact current hex value: a custom color not in the swatches results in none pressed. Switching off preserves requested brightness; changing brightness while off stores desired level but effective brightness remains zero. Turning on restores that level immediately. Lit boolean represents switch position; at brightness0, lit true is permitted yet readout Unlit and no visible glow. This local model has no physical light bulb, device pairing, hardware control, image export or network communication.

### DOM wiring and input handling

Retain #lamp display, #shape native select (round,cylinder,oval), #color native color field, #pattern select (ribs,wave,dots), #brightness range min0 max100 default70, #level output, #light-state, #toggle, #summary, #speech, #reset and four buttons with their original data-color values. The script uses #lamp as CSS geometry state; ensure other data-color elements aren't unintentionally inserted under root. Shape/pattern listen to native change, brightness/color to input, swatches and toggle to click. An adapter can set a valid #brightness value then dispatch native input to observe resulting snapshot; do not edit CSS variable and expect model update. Reset reassigns original shape/color/pattern/level, lit true, and renders. Each render dispatches a snapshot including initial state; no separate exported setters or register function. The reported effectiveBrightness is computed from effective fraction×100 and should be treated as a numeric visual percentage, not lumens.

### Visual choreography and accessible alternatives

The lamp dataset shape/pattern/lit reflects actual configuration. CSS --color takes hex, --light effective normalized fraction, and --glow rgba parsed from chosen hex with alpha0.8×effective fraction. Glow is thus not just CSS decoration unrelated to the switch. aria-label explicitly names shape, color, pattern and light status. Toggle has aria-pressed representing requested switch and text Switch light off/on; light-state says LIT only if lit and brightness nonzero. Native color control accessibility differs by browser, so fixed named swatches with pressed state provide alternative. Range output reports percent and text summary describes current configuration independent of hue. Native Tab/Space/Enter and slider keys work; reduced-motion style retains state and configuration.

### Troubleshooting and model boundary

If light toggle is on but no glow, inspect brightness0 before blaming CSS. If requested brightness stays100% after Switch light off, this is intended preservation, while effectiveBrightness0 is actual visual emission state. If changing custom color leaves no selected swatch, correct unless exact swatch hex chosen. If styles/label appear incorrect, check #lamp dataset and CSS properties and original markup. Use real supported native input rather than dispatching fabricated event details. This component models paper lantern visual appearance only; it is not a safety-tested lighting fixture, actual light output model or smart-device control. All settings reset on reload. Any application persistence, sharing or generated images would require separate authorized integration.

## Verification

The existing [component-specific browser test](../tools/test-lantern.cjs) contains assertions for:

- Initial round and visible glow, Jade swatch; switch shape to cylinder and dots pattern.
- Brightness100, light toggle preserves brightness; reset70/coral/round.
- Artwork decode, responsive viewport and page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world event or financial verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/yoru-lantern-designer`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [lantern-artisan.webp](assets/lantern-artisan.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
