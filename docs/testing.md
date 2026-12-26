# Verification and evidence

Audited source 270a4cd has six chapters, seven original local WebP and 60 tracked paths. Existing assertions are not a new passing run. Preserve source/visuals and actual behavior, no new components or audio.

## Existing entry points

```sh
node --check gallery.js
PLAYWRIGHT_MODULE=playwright node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The aggregate script enumerates exactly seven test-[a-z]+ scripts, executes each subprocess and stops on failure. The [Pages workflow](../.github/workflows/gallery.yml) installs pinned Playwright 1.56.0 and Chromium in runner temp, supplies PLAYWRIGHT_MODULE, runs browser and clean source archive checks before staging/deploy. If browser runtime unavailable, report limitation; do not claim hosted success.

Existing archive checker packs root plus six original chapter manifests and installs each in temporary directories offline with lifecycle scripts disabled. It verifies actual package metadata, required HTML/JS/CSS/README/LICENSE/WebP and umbrella demo paths. Those existing source-review archives include illustration assets; this does not establish code-only distribution eligibility. See [release planning](release-planning.md).

## Existing source assertions

| Test | Actual regression target from source |
|---|---|
| [test-lantern.cjs](../tools/test-lantern.cjs) | Shape/color/pattern, 100% brightness, off/on state and reset round/70%/sample color |
| [test-queue.cjs](../tools/test-queue.cjs) | 3→6 waiting, full issue disabled, FIFO served001 then002, full undo refused, return order and reset |
| [test-itinerary.cjs](../tools/test-itinerary.cjs) | Sum100/unique100, sum145/unique130 and 15min overlap, sum180/unique145 and pair count, clear/reset |
| [test-budget.cjs](../tools/test-budget.cjs) | 30 initial tokens, 22 then18 remaining, invalid smaller budget retained, unaffordable/undo/reset |
| [test-wishes.cjs](../tools/test-wishes.cjs) | Add/tint/edit/delete/restore current tags, actual UTF-8 download includes edited current record |
| [test-stamps.cjs](../tools/test-stamps.cjs) | 2→3 selected, literal title, ink, serialized SVG escaped title, correct selected count, internal symbol href, only namespace URL, reset |
| [test-gallery.cjs](../tools/test-gallery.cjs) | Actual six cards, search, selected chapter/standalone, clear and frame input state |

Existing tests cover desktop/narrow widths 930/390/320, reduced-motion at narrow where specified, actual input/state, image decode and error/overflow checks. Additional manual screen-reader/focus/visual review remains separate. Wish and SVG text contents are existing local export functionality, not media/audio. Use synthetic text only; no audio generated or played.

## Hosted and artifact evidence

Pages workflow stages existing artwork-bearing root manifest files and deploys main after successful gates. Confirm exact hosted run SHA and actual public route results before claiming new live state. Code-only original-source artifact eligibility, clean payload and independent release verification are separate; no npm publication. Record exact command, revision, output, failed/skipped/unavailable check and limitations. Tests do not certify all privacy, security or legal rights. See [governance](governance.md).

## Verified exact-source evidence

For commit `d81fd24ba9528991688334ae5c01f6fe19ad126e`, [gallery and browser source tests/Pages](https://github.com/brajesh31-dev/yoru-lantern-ui/actions/runs/51975335488), [documentation and strict types](https://github.com/brajesh31-dev/yoru-lantern-ui/actions/runs/51975335441), [archive and installed-package browser tests](https://github.com/brajesh31-dev/yoru-lantern-ui/actions/runs/51975335523), and [default CodeQL](https://github.com/brajesh31-dev/yoru-lantern-ui/actions/runs/51975335547) all passed. The six event contracts exercise 27 native actions, 31 exact snapshots and two intentional no-event checks in source and both installed forms. All 21 offline archive installations and 108 original installed-file checks passed. Seven live sitemap routes and canonical metadata were verified. No new audio played or produced. Zero open CodeQL, Dependabot and secret-scanning alerts observed; dated evidence is not a guarantee of future security.
