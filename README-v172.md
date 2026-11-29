# Learnspot v172 – Mac-inspired refinement

Install: replace the existing GitHub Pages project files with the contents of this ZIP, including `assets`, `mac172.css` and `mac172.js`. No SQL or AI setup is required. Existing account data, XP thresholds, notes and other saved data are unchanged.

## Changes
- Preserved the v171 Universe renderer, black background, nebula and original camera controls. Added animated full halo and up to 650 additional fine orbiting particles, denser central star distribution, closer meteor paths, smooth course opacity transitions and an explicit return-to-overview control (also reset / Escape). Unselected course nodes are excluded from pointer hit-testing. Course selection can be toggled off by selecting it again.
- Universe dashboard retains its dark window style but has a distinct heading and revised metric cards with colored status dots instead of accent side borders.
- XP explorer: single emblem at a time, per-level geometric variants, keyboard and button navigation, title bar with circular close control, thinner progress bar and dedicated return-to-current-level control. Existing XP accounting remains unchanged.
- Shared window/surface, control and segment styles across app views; Today receives a compact statistics section, quick action dock, grouped planner and reduced borders. Focus Lab retains its method selector and session engine but uses separate SVG illustrations and colors for each method. Exam Lab separates existing local practice and topic-planning functions into two panes; the older conflicting toggle was removed. No AI was reintroduced.

## Verification
- Node syntax checks on changed scripts; local Chromium smoke172 test using seeded user data and local images. Desktop and mobile viewport: course focus/reset and other course inert state, graph zoom/rotation, panels, search, course filters, settings, focus method selection, XP arrows and close, Today route, Exam Lab tab switching, return to Universe. No page errors during these tests. No actual Supabase login or physical mobile touch test; no exhaustive app-wide regression or visual review of every route. The shared design treatment does not mean every view has been individually rebuilt. Halo is artistic Canvas rendering, not a physical simulation.
