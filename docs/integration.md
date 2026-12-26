# Standalone integration and event contracts

Choose a real existing chapter from the [six-chapter catalog](../README.md#six-chapters). Each supplied script enhances specific document markup and IDs, not one universal element API. Use actual existing index layout with required native fields, stylesheet and local artwork, or an independently reviewed consumer markup. Isolate multiple documents to avoid duplicate ID/global conflicts. Same-origin iframe is useful for source preview, not a security sandbox for untrusted code.

```html
<iframe src="../lantern-designer/index.html" title="Paper Glow local lantern preview" loading="lazy"></iframe>
```

The URL is relative to a docs/ consumer page; adjust to your document. Source events bubble within the chapter document, not across an iframe automatically. Reports may accompany initialization/render/reset, not only user actions. Do not regard them as consent for external action.

| Existing source | Bubbling event | Detail field names |
|---|---|---|
| [Paper Glow](../lantern-designer/lantern-designer.js) | yoru-lantern-change | shape, color, pattern, brightness, lit, effectiveBrightness |
| [Stall Tickets](../stall-queue/stall-queue.js) | yoru-queue-change | waiting, served, nextTicket, capacity |
| [Night Parade](../festival-itinerary/festival-itinerary.js) | yoru-itinerary-change | selected, overlaps, selectedMinutes, uniqueMinutes |
| [Festival Purse](../token-budget/token-budget.js) | yoru-purse-change | budget, spent, remaining, ledger |
| [Wish Ribbons](../wish-tags/wish-tags.js) | yoru-wishes-change | tags, capacity |
| [Moon Stamps](../stamp-card/stamp-card.js) | yoru-stamp-change | title, ink, stamps |

Lantern brightness is configured value; lit and effectiveBrightness distinguish off state. Queue waiting and served are copied local ID arrays. Itinerary selected event objects supply name/start/end and overlaps, selectedMinutes and uniqueMinutes. Token remaining is exact fictional allowance minus spent, ledger entries copied. Wish tags list copied with capacity 12; may include local private text, avoid logs/sharing. Stamp card stamps contain selected decorative motif IDs and title/ink, no credential.

## Local export

Wish Ribbons explicitly downloads actual current notes as UTF-8 text. Source remains local; review output before sharing. Moon Stamps generates SVG using DOM text/attributes, current selected geometric symbols and internal fragment references. The source uses XMLSerializer for actual card DOM. No external image/font references or original WebP exported. Input title is literal text, not injected SVG markup; tested escaping does not make an arbitrary uploaded SVG safe. Consumers should use authorized artwork and original code notices; code-only artifacts exclude gallery scene WebP and full illustrated demos.

Preserve native semantics, actual model bounds, state status and disabled, explicit reversal/reset, reduced motion and local output action. Never treat token spend, queue, wishes, schedule or stamp event as real-world admission/payment/messaging/credential. No audio generation/playback. See [privacy](privacy.md), [testing](testing.md), [release planning](release-planning.md).
