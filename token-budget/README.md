# Token Budget / Festival Purse

[Standalone component](index.html) · [Runtime](token-budget.js) · [Stylesheet](token-budget.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#purse`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="token-budget.css">
<!-- Copy the full host markup with id="purse" from index.html. -->
<script>
document.addEventListener('yoru-purse-change', event => {
  if (event.target.id !== 'purse') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="token-budget.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`yoru-purse-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| budget | Integer 0–60, never below current spent amount through supported input. |
| spent | Integer sum of ledger item costs. |
| remaining | Integer budget−spent, never negative through supported actions. |
| ledger | Array of copied {name:string,cost:number} in selection order. |

## Control behavior

### Local fictional token ledger

Initial budget30 fictional tokens, empty ledger. Five fixed choices Paper fan4, Festival sweet3, Mini lantern8, Game token5, Souvenir ribbon2. Multiple selections of same item are permitted: these are not unique inventory. Add only when item's fixed cost <= remaining; otherwise actual button disabled and handler guards against overspend. Spent sums selected item cost; remaining budget minus spent. Starting30 and adding Mini lantern8 gives22 left, then Paper fan4 gives18. Undo pops most recent ledger choice and restores its token cost, not any arbitrary selection. Number budget can be adjusted to 0–60 whole tokens provided new amount >= already spent. Changing budget doesn't alter prior ledger. If attempted lower than spent, invalid/empty/out-of-range, status reports last-valid retained and model/coins unchanged; blur restores prior valid value. Reset clears ledger and restores30. No actual purchase, currency conversion, money transfer, credit balance, tax, inventory, shop service or external refund.

### DOM wiring and event use

Keep #budget number min0/max60/step1 default30, #items empty, #coins empty, #ledger empty, #remaining output, #spent, #count, #undo, #reset, #status and #speech. Script generates five item rows with cost text and native buttons labelled Add Paper fan etc. Render creates one decorative coin span per integer remaining and list row for each selected item, recalculates disabled states and statuses. Native budget input accepted if validity.valid and not below current spend; input rejects invalid and renders no new snapshot until valid change or blur recovery. Each render (including initial, action, undo and reset) dispatches copied ledger and numeric totals. No exposed spend/undo setter or arbitrary price editing API. Adapter can observe values and use actual enabled controls; don't change coin count or text as replacement for model. Duplicate chosen rows remain independent copies, and ledger order determines Undo.

### State and keyboard accessibility

Native numeric budget and labelled Add/Undo/Reset buttons support keyboard/touch. Costs shown as text; remaining, spent and count readable independent of visual coin markers. Add disabled when price exceeds current balance and Undo disabled when ledger empty. Speech names remaining tokens, status reports accepted choice/reversal or rejected budget. Reduced-motion CSS doesn't alter wallet arithmetic. Preserve token/fictional wording so user's setting is not mistaken for actual finances. Coin count max60 ensures visual representation stays bounded by supported budget.

### Troubleshooting and model use

If a choice disabled although visually available, compare its cost with actual remaining, not total budget. If budget value returns to30 on blur, prior entry may be lower than spent or invalid; undo some choices then choose lower budget. If one token remains no item can be added (minimum2); raise budget validly or undo. Zero budget valid only when spent0. Undo can restore last choice but there is no redo or full history. A user can set arbitrary fictional budget without financial consequences; this is not a spending app or payment validation, and the event exposes only local choice list. Do not integrate directly into real payment flow or represent fictional costs as currency. No external purchases, actual balances, or financial decisions were verified by this documentation pass.

## Verification

The existing [component-specific browser test](../tools/test-budget.cjs) contains assertions for:

- Initial30 coins, add mini lantern and fan, occupancy/count and invalid lower budget restoration.
- Adjust budget until one remaining disables costly choices, undo restores balance, reset clears ledger/30 coins.
- Image decode, viewport and no page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world event or financial verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/yoru-token-budget`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [token-visitor.webp](assets/token-visitor.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
