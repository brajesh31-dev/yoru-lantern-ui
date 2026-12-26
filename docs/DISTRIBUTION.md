# Original code-only distribution and verification

## Preserve the illustrated festival gallery

Yoru Lantern contains six original independent browser-native festival controls and seven original WebP illustrations. All six original runtime/style sources and independently authored event detail declarations qualify for code-only archives under the original MIT software notice. The source gallery, complete standalone HTML, visual artwork, styles and behaviors are retained unchanged. Separate gallery artwork, recordings, audio and external media are not packaged. The package is not a duplicate illustrated gallery.

Paper Glow needs its documented CSS/DOM controls. Moon Stamps serializes local decorative SVG geometry and text from the supplied markup. Provide the exact documented internal SVG symbols and root instead of relying on an invented standalone mount. Wish Ribbons creates a local text file when the user requests it. The queue and token ledger are fictional local state, not tickets or payment processing.

## Exact preview archive scope

| Channel | Scope | Archive count |
|---|---|---:|
| GitHub Packages | @brajesh31-dev | 7 |
| Named prereleases | This repository | 7 |
| Personal npm stage-ready only | @brajesh31 | 7 |
| Organization npm stage-ready only | @brajesh31-dev | 7 |

Version 0.1.0 was verified public on GitHub Packages only; confirm exact version availability at install time. GitHub Packages and public npm are distinct registries. Actual public npm submissions remain deferred for both scopes.

| Control and guide | Umbrella subpath | Individual GitHub Packages install |
|---|---|---|
| [Paper Glow](../lantern-designer/README.md) | `./lantern-designer` | `npm install @brajesh31-dev/yoru-lantern-designer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Stall Tickets](../stall-queue/README.md) | `./stall-queue` | `npm install @brajesh31-dev/yoru-stall-queue@0.1.0 --registry=https://npm.pkg.github.com` |
| [Night Parade](../festival-itinerary/README.md) | `./festival-itinerary` | `npm install @brajesh31-dev/yoru-festival-itinerary@0.1.0 --registry=https://npm.pkg.github.com` |
| [Festival Purse](../token-budget/README.md) | `./token-budget` | `npm install @brajesh31-dev/yoru-token-budget@0.1.0 --registry=https://npm.pkg.github.com` |
| [Wish Ribbons](../wish-tags/README.md) | `./wish-tags` | `npm install @brajesh31-dev/yoru-wish-tags@0.1.0 --registry=https://npm.pkg.github.com` |
| [Moon Stamps](../stamp-card/README.md) | `./stamp-card` | `npm install @brajesh31-dev/yoru-stamp-card@0.1.0 --registry=https://npm.pkg.github.com` |


The umbrella can be installed with `npm install @brajesh31-dev/yoru-lantern-ui@0.1.0 --registry=https://npm.pkg.github.com` once the exact version is confirmed available. For the [Paper Glow lantern designer](../lantern-designer/README.md), after preparing the exact documented markup:

```js
import "@brajesh31-dev/yoru-lantern-ui/lantern-designer";
import "@brajesh31-dev/yoru-lantern-ui/lantern-designer/style.css";
```

Treat the JavaScript as a side-effect module after its native HTML root is present; fixed IDs mean repeated instances in one document are not supported. The standalone package has a root entry and `/style.css` export. Use a bundler that supports CSS imports or configure a browser import map and stylesheet separately. Type declarations model actual bubbling event detail; they do not invent a JavaScript mount function or custom elements. Use actual source-specific guide details and native inputs.

## Exact-source preparation and offline checks

Use Node 24.24.0 and npm 11.21.3. Choose a new directory and replace EXACT_SHA with the exact verified main commit.

```sh
node tools/prepare-code-only.mjs . /tmp/yoru-personal brajesh31 npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/yoru-org brajesh31-dev npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/yoru-github brajesh31-dev github EXACT_SHA
```

The allowlist binds six exact control paths and their runtime/style/type SHA-256 digests. The builder validates original licenses and package manifests; it rejects external media references and unlisted payloads. The standard SVG namespace and local souvenir download filename are permitted literals, not media fetches. Offline npm packing inspects every tar entry and computes SHA-256 and npm integrity. Install all seven archives in a fresh offline consumer; check identical runtime/style/declaration bytes in both package forms.

Hosted tests exercise original native interaction state via the existing full-source suite, including original local text and self-contained SVG output. The new event contract runner checks actual source and installed scripts/styles using source HTML and artwork only as local test fixtures. It checks six event contracts, 27 native actions, 31 exact emitted snapshots and two intentional no-event draft edits; installed mode verifies the actual loaded packaged bytes. No audio creation or playback occurs.

## GitHub release and Pages gates

Before the manual GitHub-only publication, successful exact-main gallery/Pages, documentation/type, and staging archive checks are required. Confirm the current default CodeQL result and security dashboard as well. Each of six individual versions receives a descriptive prerelease tag and title; the umbrella receives v0.1.0. Each attaches archive, evidence JSON and checksum. Verify actual public package listing, all release target commits, asset sizes and hashes before claiming publication. Never repeat a dispatch blindly if publication is partial.

Pages deploys the original gallery and adds canonical, social and robots metadata and a seven-route sitemap on the deployment output only. Existing source and visual layout remain unmodified. The source-review archives that include artwork are not the new public code-only packages.

## Public npm stage deferral

No public npm scope is submitted from this archive/release workflow. The owner requested deferral due to reservations. When authorized later, rebuild the exact source version, check durable archive hashes and use the official staged publish workflow within available capacity. The owner handles required approvals and 2FA. Never assume GitHub Packages proves public npm availability.

## Privacy, security and source rights

The fictional festival models are local. Do not put real payment, reservation or personal details in example values. Wish text and decorative souvenir titles can be private; review local downloads before sharing. Stamp Card's SVG is text/geometry generated from internal documented consumer markup. Source art stays separate from code-only packages. See [privacy](privacy.md), [security](../SECURITY.md), [integration](integration.md), [testing](testing.md) and [governance](governance.md). Exact hashes verify byte identity, not ownership of every third-party asset.

## Verified publication

The exact reviewed source commit `d81fd24ba9528991688334ae5c01f6fe19ad126e` passed all four hosted checks. Seven public GitHub Packages and seven named prereleases were verified, including all 21 attached archives/evidence/checksum assets matched against local size and SHA-256. [Publication workflow](https://github.com/brajesh31-dev/yoru-lantern-ui/actions/runs/51976147069) passed all eight jobs. The [durable archive inventory](STAGING-INVENTORY.md) records all 21 archives including 14 unsubmitted public npm scope archives. Seven live sitemap paths and canonical metadata verified. Direct CDN byte verification remains unverified due to network policy.
