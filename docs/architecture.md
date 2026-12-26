# Architecture

Audited source 270a4cd has six independent chapter directories, 60 tracked paths, seven original WebP and one root manifest. Browser-native static source needs no remote runtime. Local original artwork complements the actual functional source; code-only distribution must separately exclude gallery artwork/media.

| Path | Responsibility |
|---|---|
| [index.html](../index.html) | Festival gallery, search and selected preview |
| [gallery.js](../gallery.js) | Six chapter records, DOM cards, selection, search and iframe fit |
| [gallery.css](../gallery.css) | Editorial festival gallery styling |
| [package.json](../package.json) | Actual umbrella source membership |
| [tools/verify-all.cjs](../tools/verify-all.cjs) | Exact seven browser test script execution |
| [tools/verify-pack.sh](../tools/verify-pack.sh) | Existing source archive clean local installs |
| [Pages workflow](../.github/workflows/gallery.yml) | Browser/pack verification, stage and deploy |

Gallery creates chapter cards from title/category/slug/description/art data using literal DOM text. Single selected local preview iframe loads the existing standalone document. Selection updates preview title/description/link, pressed state and scroll/focus; reduced-motion preference uses instant scroll. Search trims and lowercases query, matches metadata and updates visible count without changing current chapter's own state. ResizeObserver is disconnected/replaced on iframe load, measures existing main/body, and reacts to image load/window resize. Standalone links identify independent pages, not screenshot substitutes.

```mermaid
flowchart LR
 U[Native user action] --> M[Local chapter model]
 M --> D[Actual numeric/text state]
 M --> V[Paper object visual feedback]
 M --> E[Bubbling yoru event]
 M --> X[Explicit local text or SVG export]
```

Standalone scripts enhance expected markup IDs with actual native controls. Each chapter owns its model and emitted snapshot; avoid duplicate IDs/global conflicts across multiple instances by using isolated documents. No universal custom element API. Same-origin iframe is not a security guarantee against untrusted source. Wish export uses actual text records; Stamp Card builds self-contained SVG DOM, uses internal symbol reference and XML serialization of current vector card, not embedded scene artwork. Native style/fields/interactive markup required by consumer code-only usage; no full illustrated gallery implied.

The existing Pages workflow invokes seven tests and source-review archive installs, stages root manifest source paths and deploys main only after success. Those source archives include illustration; original-code-only artifact review is separate. See [integration](integration.md), [testing](testing.md) and [release planning](release-planning.md).
