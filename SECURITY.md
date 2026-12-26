# Security policy

Yoru Lantern is a static fictional night-festival collection of six local controls. No real flame/electrical operation, queue/customer system, event booking, payment, public wishing/messaging, admission or credential. Inputs, downloads, vector serialization and workflows still require careful security review.

## Private reporting

Use GitHub private vulnerability reporting if available; otherwise contact maintainer through known private channel without publicly exposing exploit details. Include exact component/route/source commit or Pages run, browser/OS, synthetic safe reproduction, expected/observed behavior and impact. Do not include private wish text, actual customer/payment details, tokens, credentials or private records. No guaranteed response schedule, bounty or certification.

## Safe testing and integration

- Isolate local checkout/server on loopback and use fictional inputs. Do not probe external systems or make real payments/messages.
- Preserve text literal rendering, input/budget/capacity bounds and actual invalid/disabled states. Real application authorization and server validation are separate.
- Wish Ribbons explicitly downloads current UTF-8 text; review file and do not share sensitive notes. Event snapshots may include private text.
- Moon Stamps serializes known vector DOM with internal symbols and literal title; no external images/font references. Escaping fixed title does not prove arbitrary uploaded SVG safe. Never treat decorative souvenir as credential.
- Preserve original code notices and artwork source. Separate code-only distribution excludes gallery images/media, no actual npm submission or audio generated/played.
- Do not weaken CI, run untrusted lifecycle scripts, expose tokens, bypass protections or fabricate successful checks.

Existing browser/source archive tests support meaningful behavior and structure, not exhaustive security audits. See [privacy](docs/privacy.md), [testing](docs/testing.md) and [governance](docs/governance.md).
