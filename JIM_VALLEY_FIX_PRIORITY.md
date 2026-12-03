# JIM VALLEY — PRIORITIZED FIX LIST

**Audit Date:** 2026-12-03  
**Rule:** Per audit instructions, **no source code was modified during this audit**. Below is the prioritized remediation plan for review before applying fixes.

---

## Priority Matrix

### CRITICAL (0 Issues)
*No critical build-breaking, routing, or missing-asset failures were found (`tsc -b` and `vite build` pass with 0 errors; `verify-assets.ts` reports 0 missing/corrupt files).*

---

### HIGH Priority (Content & Media Completeness)

1. **Missing `Rolling Sea` Tracklist & 5 Reviews**
   - **Affected:** `src/data/albums.ts` (`/music/rolling-sea`)
   - **Finding:** Original `rolling-sea.html` includes a 14-song tracklist and 5 detailed reviews (`J.R. Wolfe`, `Pamela Polland`, `Sioux Chicka`, `Dave Child`, `Russell Holster Jr.`), which are currently absent.
   - **Recommended Fix:** Add the verified 14-track list and 5 reviews to the `rolling-sea` entry in `src/data/albums.ts`.

2. **Missing `Toward the Sacred` Tracklist, Credits & 11 Reviews**
   - **Affected:** `src/data/albums.ts` (`/music/toward-the-sacred`)
   - **Finding:** Original `TowardTheSacred.html` includes tracklist, per-song instrumentation credits, and 11 reviews (`Jim Hoke`, `Jeff Green`, `Marc Willett`, `Rick Ravenscroft`, `Pamela Polland`, `Dianna`, `Dennis Hysom`, `Linda Edlund`, `Jazz Bro`, `Dianna Veleke`, `Rusty Reid`).
   - **Recommended Fix:** Populate `tracks`, `credits`, and `reviews` for `toward-the-sacred` in `src/data/albums.ts`.

3. **Missing `Hidden Gems` Tracklist & Album Review**
   - **Affected:** `src/data/albums.ts` (`/music/hidden-gems`)
   - **Finding:** Original `Hidden-Gems.html` includes song titles (`Natural Man`, `Cowgirls`, `Blinded By Love`, `Street Dance`, `Chickens`, `Grey Skies & Wendy`, `Lilac Toe Trimmer`, `Switzerland in the Rain`, `Rabbits in the Park`, `If I Were a Bird Tonight`) and an in-depth album review.
   - **Recommended Fix:** Add the verified tracks and review summary to `hidden-gems` in `src/data/albums.ts`.

4. **Missing `A Garden Faire` Audio Sample Links (`.m4a`)**
   - **Affected:** `src/data/albums.ts`, `src/pages/music/AlbumDetailPage.tsx` (`/music/a-garden-faire`)
   - **Finding:** Original `Garden-Faire.html` provides 3 audio sample links (`Ebb and Flow Sample.m4a`, `Prayer Wheel Sample.m4a`, `Spring Fandango Sample.m4a`).
   - **Recommended Fix:** Add an authorized `audioSamples` field to `Album` and render HTML5 `<audio controls>` players (linking or playing the authorized samples) on `/music/a-garden-faire`.

---

### MEDIUM Priority (Historical Fidelity,Unused Assets & QA)

5. **Unused `JVP.html` Band Photo (`1.jpg`), Wurlitzer Manor Story & Maddy Dullum Review**
   - **Affected:** `src/pages/main/JvpPage.tsx` (`/jvp`)
   - **Finding:** High-res band photo `1.jpg` (`1042×754`) is downloaded but unused; the September 2019 Wurlitzer Manor concert story, keyboard-playing note, and Maddy Dullum (Kimball Coffeehouse) review are missing.
   - **Recommended Fix:** Display `1.jpg`, add the Wurlitzer Manor section, and add the Maddy Dullum review card to `JvpPage.tsx`.

6. **Unused `bio.html` Archival Photos & 11 YouTube Embeds on `/bio`**
   - **Affected:** `src/pages/main/BioPage.tsx` (`/bio`)
   - **Finding:** 8 valid archival images from `bio.html` (`harpo-fang3.jpg`, `jim-16magazine-1967.jpg`, `jim-viceroys-nancy-claire2.jpg`, `jim-highsteppin.gif`, `don-and-the-goodtimes2.gif`, `goodtimes.gif`, `janice-wagner-bluehouse3.gif`, `angkorwat1.jpg`) and the 11 historical YouTube embeds are not shown on `/bio`.
   - **Recommended Fix:** Add an "Archival Photo & Video Gallery" section at the bottom of `BioPage.tsx` showcasing the remaining downloaded `bio.html` photos and video highlights.

7. **Archived 2020 JVP Gig Schedule Missing on `/schedule`**
   - **Affected:** `src/pages/main/SchedulePage.tsx` (`/schedule`)
   - **Finding:** Original `schedule.html` lists the 2020 JVP dates (`Jan 3`, `Feb 7`, `Feb 29`, `Mar 6, 2020` at O'Neill's and The Spar).
   - **Recommended Fix:** Add a clearly labeled *"Historical 2020 JVP Performance Archive (Past Dates)"* card below the Booking Inquiry form so historical context is preserved without misleading users.

8. **Live Chrome DevTools Browser & Responsive QA Verification**
   - **Affected:** All 43 routes across `375×812` through `1920×1080`
   - **Finding:** Live browser verification was blocked (`ENOENT: DevToolsActivePort`).
   - **Recommended Fix:** Enable Chrome remote debugging (`chrome://inspect/#remote-debugging`) and run the `browser` subagent across all viewports and interactive controls.

---

### LOW Priority (Polish & SEO Enhancements)

9. **3-CD Special Combo Interactive Selector on `/shop`**
   - **Affected:** `src/pages/shop/ShopPage.tsx`
   - **Recommended Fix:** Add an interactive 3-CD picker UI (using shadcn `Checkbox` / `Select`) showing the selected 3 titles before redirecting to the official PayPal store.

10. **Full `sitemap.xml` Coverage & Vite 8 `import.meta.dirname` Warning**
    - **Affected:** `public/sitemap.xml`, `vite.config.ts`
    - **Recommended Fix:** Add all Rainbow Planet routes to `public/sitemap.xml`, and replace `__dirname` with `import.meta.dirname` in `vite.config.ts`.

---

## Suggested Implementation Order
1. **Batch 1 (Content & Audio):** Items #1, #2, #3, #4 (`src/data/albums.ts` + `AlbumDetailPage.tsx`).
2. **Batch 2 (JVP, Bio & Schedule Fidelity):** Items #5, #6, #7 (`JvpPage.tsx`, `BioPage.tsx`, `SchedulePage.tsx`).
3. **Batch 3 (Polish & Live QA):** Items #9, #10, and #8 (Chrome DevTools live QA pass).
