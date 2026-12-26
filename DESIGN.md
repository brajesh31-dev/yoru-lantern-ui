# Yoru Lantern design

A fictional midnight festival beneath glowing paper lanterns. Warm amber, coral, deep jade, midnight indigo ink, cream paper, bold print frames, serif titles and original expressive manga characters define the identity. The existing six chapters center on a physical object rather than a generic background: lantern shade, FIFO printed tickets, event program, token discs, wish ribbons and stamp card.

![Festival cover](art/festival-cover.webp)

## Interface grammar

Lantern shade shape and printed pattern change with real input; glow intensity follows actual configured value and switch. Queue tickets reflect first-in/first-out order, not arbitrary decorative rearrangement. A program timeline encodes time intervals and actual positive overlaps. Token discs correspond exactly to remaining model units; a failure to fit a purchase is represented by disabled/refusal state, never silently debiting. Wish ribbons are actual editable text records. Geometric stamp card is real DOM SVG which follows selected motifs and ink, and serializes its displayed vector.

| Chapter | Physical state | Actual value |
|---|---|---|
| Paper Glow | Shape/pattern/color/brightness | Selected settings and lit/effective brightness |
| Stall Tickets | Printed line and served pile | Waiting order, served history, next ID and capacity |
| Night Parade | Program timeline and conflicts | Selected intervals, pairwise overlap, sum and union |
| Festival Purse | Remaining token discs | Budget, spent, remaining and ledger |
| Wish Ribbons | Paper note tags | Actual text, tint, editing and capacity 12 |
| Moon Stamps | Geometric card and selected impressions | Title, ink, six motif IDs and actual output SVG |

Reversal and reset act on model data. Touch-sized native targets, visible focus and status text support interaction independent of color. Reduced-motion paths should remove nonessential transitions while preserving exact state. Actual source and original dedicated illustrations are preserved. No real flame/electricity, customer queue, event booking/payment, public posting, religious promise, admission ticket or credential. No audio produced, no new assets/components. See [motion](docs/motion.md), [accessibility](docs/accessibility.md) and [testing](docs/testing.md).
