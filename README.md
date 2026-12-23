# Yoru Lantern UI

Six original illustrated midnight festival components with genuine local interactions and no runtime dependencies.

[Live interactive gallery](https://brajesh31-dev.github.io/yoru-lantern-ui/)

| Chapter | Folder | Local behavior |
| --- | --- | --- |
| Paper Glow | lantern-designer | Physical paper shade, color, pattern, glow |
| Stall Tickets | stall-queue | Bounded FIFO tickets and reversal |
| Night Parade | festival-itinerary | Fictional events and exact time overlaps |
| Festival Purse | token-budget | Fictional token balance, spend and undo |
| Wish Ribbons | wish-tags | Editable paper notes and plain text export |
| Moon Stamps | stamp-card | Decorative stamp card with self-contained SVG export |

Each chapter includes independent HTML, CSS, JavaScript, original WebP, README, MIT license and package manifest. The seventh original image is the anthology cover. Everything is local; no real events, admissions or transactions. No uploads or runtime network dependency.

Run a local static HTTP server from this root. Package any chapter with `npm pack ./lantern-designer` or the whole collection with `npm pack .`. No registry publication. The Pages workflow gates deployment on three-width browser tests and clean offline archive installs.
