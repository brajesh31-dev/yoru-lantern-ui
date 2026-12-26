# Stamp Card / Vector Souvenir

[Standalone component](index.html) · [Runtime](stamp-card.js) · [Stylesheet](stamp-card.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#stamps`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="stamp-card.css">
<!-- Copy the full host markup with id="stamps" from index.html. -->
<script>
document.addEventListener('yoru-stamp-change', event => {
  if (event.target.id !== 'stamps') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="stamp-card.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`yoru-stamp-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| title | String trimmed title or fallback A festival memory. |
| ink | String coral, indigo or jade. |
| stamps | Array of selected fixed icon IDs in canonical order: lantern, moon, flower, fan, cloud, ribbon. |

## Control behavior

### Decorative stamp model

Six independently togglable symbolic stamps Lantern, Moon, Flower, Fan, Cloud and Ribbon, initial Lantern and Flower selected. Native title text maxlength40 default A night under lanterns; trimmed empty falls back A festival memory. Ink coral #ac503e, indigo #354765 or jade #427568. Toggling a chosen stamp removes it; count selected Set, canonical order fixed by catalog not click history. Each selection is purely decorative local souvenir, not loyalty points, real admission ticket, authenticated certification, collection competition or claim of attendance. Reset clears/restores initial stamps title/ink. Title and ink changes don't alter selected stamps. No custom upload, logo ingestion, image editing, template import or new stamp shape API.

### Host, SVG symbols and actual events

Keep #stamp-buttons empty, #form containing #title and #ink, #save, #reset, #card inline SVG width800 height540 viewBox0 0 800 540 role img with title/desc, #card-heading, #card-stamps dynamic group, #card-count, #card-desc, #count, #speech, #status. Original SVG contains embedded symbol definitions with ids lantern-icon, moon-icon, flower-icon, fan-icon, cloud-icon and ribbon-icon. Their paths are original code-native vector shapes in authorized source, not external raster art; preserve them in approved art gallery. Each render rebuilds six fixed stamp groups in 3×2 layout, circle and text for all; selected groups additionally reference corresponding local symbol with use href. Group data-stamp id and data-active string identifies exact state. The SVG heading measures computed text length and compresses to width700 with textLength/lengthAdjust only if needed. Result depends on browser SVG/font behavior, so preserve native SVG context. Runtime generates six actual native buttons labelled Toggle Lantern stamp etc and aria-pressed follows choice. Native title input and ink change rerender; form submit prevented. Event emits initial and every actual render with trimmed title selected IDs; it excludes CSS, geometry and SVG serialization. Modifying SVG groups directly won't update model; use native controls. No public function for arbitrary icon insertion.

### Actual local vector export and package boundary

Existing Save clones entire #card SVG, XMLSerializer serializes it with embedded definition symbols, Blob type image/svg+xml;charset=utf-8, temporary link suggests yoru-festival-memory.svg and revokes object URL after one second. User title is set via textContent and serializer escapes XML characters, not raw interpolated markup. Existing inline vector definitions remain self-contained inside clone and refs are local fragment ids. Raster illustration outside #card isn't drawn into SVG. This is a vector export, not screenshot, PNG conversion, raster download or externally uploaded asset. Status says downloaded after request, not verified written location. The full SVG includes pre-existing vector art; code-only package candidate must exclude protected or unapproved raster assets and ensure any embedded symbol shapes are approved original material before distribution. Host-provided authorized markup requires the matching symbols, not an unapproved reconstruction. This documentation neither creates a new image nor executes export. The source gallery and code-only package must remain distinct.

### Access and troubleshooting

Native title, ink select, stamp buttons, reset/save support keyboard/touch. Decorative button icons aria-hidden, accessible names/title text and pressed semantics distinguish stamps. SVG role img with labelled title/desc describes current title and selected names; count appears as text, not only stamped color. Reduced motion doesn't change selected record. If title shows fallback after blank entry, correct. If title appears compressed, computed length exceeded700; shorter title avoids compression. If inactive stamp still displays circle/text, placeholders remain even unselected. If exported SVG lacks symbol art, verify #card clone includes embedded defs and href fragments; do not fetch outside artwork. If user sees export status but no file, browser download controls may have blocked request. No actual export test executed here, so no current proof of bytes or renderer portability. Decorative card never authenticates attendance or payment.

## Verification

The existing [component-specific browser test](../tools/test-stamps.cjs) contains assertions for:

- Initial two active groups, toggle third, edit title with markup-like text, select jade and check stroke.
- Existing test inspects SVG filename/serialized escaped text, active states, local embedded moon symbol and href.
- Reset title/stamps, image decode, viewport fit and page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world event or financial verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/yoru-stamp-card`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [festival-stamp-keeper.webp](assets/festival-stamp-keeper.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
