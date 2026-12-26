# Yoru Lantern UI

**An independent midnight festival manga interface collection by Brajesh Kumar.** Six existing local controls turn paper lanterns, queue tickets, time programs, imaginary tokens, wish ribbons and souvenir stamps into actual interactive objects. Expressive original characters and tactile printed frames reinforce real state, not decorative-only animation.

[Interactive gallery](https://brajesh31-dev.github.io/yoru-lantern-ui/) · [Design](DESIGN.md) · [Developer documentation](docs/README.md)

![Original midnight festival anthology cover](art/festival-cover.webp)

## Contents

- [Current source](#current-source)
- [Six chapters](#six-chapters)
- [Design and actual state](#design-and-actual-state)
- [Get started](#get-started)
- [Local source packages](#local-source-packages)
- [Integration and accessibility](#integration-and-accessibility)
- [Verification and export](#verification-and-export)
- [Privacy and security](#privacy-and-security)
- [Maintenance and rights](#maintenance-and-rights)

## Current source

| Audited baseline 270a4cd | Count |
|---|---:|
| Existing independent chapter folders | 6 |
| Root umbrella source manifest | 1 |
| Original local WebP (including cover) | 7 |
| Baseline tracked paths | 60 |
| New controls in current maintenance | 0 |
| Public npm availability asserted | 0 |

The source, titles, gallery artwork and underlying UI remain unchanged in this enhancement. Source scope is not an actual new hosted Pages deployment or release claim. Existing source-review archives include artwork; original-code-only artifacts require separate rights and contents review, exclude illustration/media, and do not entail npm submission.

## Six chapters

| Chapter | Actual local interaction | Standalone | Usage |
|---|---|---|---|
| Paper Glow | CSS paper lantern shape/color/pattern/brightness, switch and reset | [Open](lantern-designer/index.html) | [Guide](lantern-designer/README.md) |
| Stall Tickets | Six-ticket bounded FIFO, increasing IDs, serve and return last served to front | [Open](stall-queue/index.html) | [Guide](stall-queue/README.md) |
| Night Parade | Six fictional events, actual pairwise overlap, sum and union of intervals | [Open](festival-itinerary/index.html) | [Guide](festival-itinerary/README.md) |
| Festival Purse | 0–60 whole fictional tokens, add fitting item, undo latest, budget constraint | [Open](token-budget/index.html) | [Guide](token-budget/README.md) |
| Wish Ribbons | Twelve editable local notes, paper tint, remove/undo, actual text download | [Open](wish-tags/index.html) | [Guide](wish-tags/README.md) |
| Moon Stamps | Six decorative geometric motifs, ink/title, exact self-contained SVG download | [Open](stamp-card/index.html) | [Guide](stamp-card/README.md) |

## Design and actual state

![Original paper lantern artisan](lantern-designer/assets/lantern-artisan.webp)

Warm amber, coral, deep jade and midnight indigo ink, cream paper, bold editorial frames and serif titles evoke a fictional night celebration. Every physical object belongs to its user action: lantern settings alter the drawn shape/pattern/color/glow; tickets show the actual FIFO line; event rectangles correspond to scheduled time; drawn token balance tracks imaginary spending; ribbons preserve editable text; collectible geometric stamps generate the same SVG card shown in the preview.

![Original festival stamp-keeper scene](stamp-card/assets/festival-stamp-keeper.webp)

Color, expression and motion reinforce actual labels, counts, overlap status, balance or vector readiness. Nothing in the gallery is a real flame, electrical device, event reservation, public wish board, payment or credential. A decorative stamp card is not proof of admission or entitlement. See [DESIGN](DESIGN.md), [motion](docs/motion.md) and [accessibility](docs/accessibility.md).

## Get started

Use an authorized local checkout. Runtime is plain native HTML/CSS/JS without external dependencies.

```sh
git clone https://github.com/brajesh31-dev/yoru-lantern-ui.git
cd yoru-lantern-ui
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ to see the searchable gallery with one actual selected preview frame, or http://127.0.0.1:8000/lantern-designer/index.html for a standalone chapter. Stop the server when finished. Each control uses its own HTML, CSS, script, local WebP, README, license and manifest.

```text
yoru-lantern-ui/
  index.html, gallery.css, gallery.js
  art/                       original festival cover
  lantern-designer/
    index.html, lantern-designer.js, lantern-designer.css
    assets/                  original scene WebP
    README.md, LICENSE, package.json
  <five companion folders>
  tools/                     seven browser checks and archive verifier
  docs/                      developer and maintenance guides
```

## Local source packages

The existing source manifest commands pack artwork-bearing source for authorized local review, not original-code-only release artifacts. Planned package names do not prove public registry availability.

| Chapter | Local source pack command |
|---|---|
| Paper Glow | `npm pack ./lantern-designer --offline --ignore-scripts` |
| Stall Tickets | `npm pack ./stall-queue --offline --ignore-scripts` |
| Night Parade | `npm pack ./festival-itinerary --offline --ignore-scripts` |
| Festival Purse | `npm pack ./token-budget --offline --ignore-scripts` |
| Wish Ribbons | `npm pack ./wish-tags --offline --ignore-scripts` |
| Moon Stamps | `npm pack ./stamp-card --offline --ignore-scripts` |
| Umbrella source | `npm pack . --offline --ignore-scripts` |

Inspect archive contents; install into a disposable authorized consumer with `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz`. No actual npm staging/submission. Code-only candidates require independent rights/allowlist/integrity checks and exclude original gallery art/media and full illustrated demo content. The six runtime scripts use actual DOM markup; they do not require the illustration files for their core local state. Moon Stamps exports its own self-contained geometric SVG, not a copy of the scene WebP. [Release planning](docs/release-planning.md).

## Integration and accessibility

Each standalone script enhances its own expected native DOM, not a universal custom-element API. Use exact component markup/IDs and isolated documents when embedding multiple chapters. Bubbling yoru change events expose actual local choices, queue snapshots, overlap pairs, token ledger, wish list or selected motifs; they do not authorize real-world transaction, messaging or access. [Integration](docs/integration.md) lists exact event field names.

Preserve native choice/input/buttons, actual disabled/bounded state, focus, keyboard/touch and explicit reversal/reset. Lantern brightness readout differs from effective brightness when unlit. Itinerary distinguishes sum from union, and no conflict at touching endpoints. Token budget refusal preserves prior valid amount. Wish edits remain available at capacity. SVG card uses literal title text and internal vector symbols. [Accessibility](docs/accessibility.md) for source-specific checks, [motion](docs/motion.md) for state-driven visual feedback.

## Verification and export

The existing [verify-all](tools/verify-all.cjs) requires seven browser tests: six chapters and gallery. [Archive installer](tools/verify-pack.sh) checks root+six source-review archives offline. [Pages workflow](.github/workflows/gallery.yml) installs pinned Playwright 1.56.0 and Chromium, runs gates then stages manifest gallery paths and deploys main on success. Existing assertions include actual model boundaries, keyboard/pointer, viewports and explicit text/SVG download; old assertion is not a new passing hosted result.

Wish Ribbons downloads actual current notes as UTF-8 plain text. Moon Stamps uses DOM vector geometry, text and internal symbols, XML serialization and explicit SVG download; exported vector excludes the original WebP scene and external image/font references. Current source test checks escaped literal title, selected stamps, internal symbol references and absence of extra external URL. These are original supplied vector/text operations, not music/media generation. No audio is produced or played in this maintenance. [Testing](docs/testing.md) describes exact source tests and honest evidence.

## Privacy and security

All events, transactions, queue IDs, wishes and souvenir credentials are fictional local model data. Do not enter private messages or real customer/payment information. Wish text persists only during session unless explicitly downloaded; event snapshots and actual file may still contain user text. Review outputs before sharing. Decorative SVG is not a valid ticket/credential or generalized sanitizer for arbitrary uploaded SVG. See [privacy](docs/privacy.md) and [SECURITY](SECURITY.md).

## Maintenance and rights

Existing original code [MIT license](LICENSE) retained. Original generated illustration scenes are fictional and separate from code-only distribution; not an affiliation with an anime franchise. All six chapters are potential original-code candidates subject exact provenance and artifact review; no artwork/media, no public npm submission. No additional component, artwork, audio or repository.

- [CONTRIBUTING](CONTRIBUTING.md), [SUPPORT](SUPPORT.md) and [CODE_OF_CONDUCT](CODE_OF_CONDUCT.md) — meaningful existing work and reproducible review.
- [CHANGELOG](CHANGELOG.md), [governance](docs/governance.md) — actual scope and evidence.
- [Release planning](docs/release-planning.md) — separate source archive and original code rights.

## Installable original-code previews

See the [distribution guide](docs/DISTRIBUTION.md) for the six individual package commands, the umbrella entry points, exact archive verification and explicit npm staging deferral. The original illustrated gallery is separate. Public package availability is asserted only after verification.

### Verified v0.1.0 original-code distribution

Six standalone controls and umbrella are now verified public on GitHub Packages. [Seven named prereleases](https://github.com/brajesh31-dev/yoru-lantern-ui/releases) have all 21 attachments verified. [Publication run](https://github.com/brajesh31-dev/yoru-lantern-ui/actions/runs/51976147069) · [Exact archive inventory](docs/STAGING-INVENTORY.md) · [Distribution and installation](docs/DISTRIBUTION.md). Fourteen npm archives across both scopes remain stage-ready, none submitted. The original illustrated gallery is unchanged. Direct jsDelivr bytes remain unverified.
