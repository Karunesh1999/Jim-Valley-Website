# JIM VALLEY — ASSET & IMAGE AUDIT REPORT

**Audit Date:** 2026-12-03  
**Manifest Source:** `src/data/asset-manifest.json` & `src/data/images.ts`  
**Verification Script:** `npx tsx scripts/verify-assets.ts` (`195 verified OK, 0 broken/missing, 2 filename+size duplicates`)

---

## 1. Asset Inventory Summary

| Metric | Count | Notes |
|---|---|---|
| Total Discovered Assets | **196** | 35 from `jimvalley.com`, 161 from `www.rainbowplanet.com` |
| Successfully Downloaded | **195** | Preserved untouched in `public/assets/jim-valley/`, `public/assets/rainbow-planet/`, and `public/assets/pdfs/` |
| Failed Upstream Downloads | **1** | `images/The Viceroys at Granny` (broken/malformed `src` on original `jimvalley.com/bio.html`) |
| Downloaded PDFs | **10** | 1 Jim Valley (`sit-upon-the-moon-press-release.pdf`), 9 Rainbow Planet (press clippings, workshop format, lyrics, movements) |
| Downloaded Raster Images | **185** | 34 Jim Valley, 151 Rainbow Planet |
| 4K-Class Masters Generated (`3840px` long edge) | **182** | Processed via Sharp (`lanczos3` + `sharpen`). `aiUpscaled: false` accurately recorded (no local Real-ESRGAN/SwinIR installed). 3 tiny `< 60px` images skipped (`layout2_r3_c1_r3_c1.jpg`, `jim-leprechaun.jpg`, `bradleyheader-coloringbook.gif`). |
| Images Referenced in `src/` | **94** | Verified via `normalizeAssetKey` in `src/data/images.ts` |
| Unused Downloaded Images | **91** | Includes legacy Rainbow Planet title banners (`about_bio.jpg`, `perf_mission.jpg`, etc.) and unused archival `jimvalley.com` photos listed below |

---

## 2. Original `jimvalley.com` Image Alignment

| Original Page | Original Image | Local Path | Used in Redesign? | Placement & Notes |
|---|---|---|---|---|
| `index.html` | `images/Jim Signature-1.jpg` | `/assets/jim-valley/portraits/jim-signature-1.jpg` | **No** | Replaced on `/` Hero with `jim-young-and-old.jpg` per user request |
| `index.html` | `images/Hidden Gems Front Final - 728.jpg` | `/assets/jim-valley/albums/hidden-gems-front-final-728.jpg` | **Yes** | `HomePage.tsx`, `albums.ts`, `products.ts` |
| `bio.html` | `images/AngkorWat1.jpg` | `/assets/jim-valley/portraits/angkorwat1.jpg` | **Yes (on Travelogue)** | Used on `/rainbow-planet/travelogue`, omitted on `/bio` |
| `bio.html` | `images/jim-age15.gif` | `/assets/jim-valley/archival/jim-age15.gif` | **Yes** | `BioPage.tsx`, `timeline.ts` |
| `bio.html` | `images/The Viceroys at Granny` | N/A | **Broken Upstream** | Malformed `src` on `jimvalley.com/bio.html` |
| `bio.html` | `images/Viceroys-...-ParkersBallroom.jpg` | `/assets/jim-valley/archival/viceroys-jv-...jpg` | **Yes** | `BioPage.tsx`, `timeline.ts` |
| `bio.html` | `images/Jim-Viceroys-Nancy-Claire2.jpg` | `/assets/jim-valley/archival/jim-viceroys-nancy-claire2.jpg` | **No** | Downloaded, unused |
| `bio.html` | `images/don-and-the-goodtimes2.gif` | `/assets/jim-valley/archival/don-and-the-goodtimes2.gif` | **No** | Downloaded, unused |
| `bio.html` | `images/goodtimes.gif` | `/assets/jim-valley/archival/goodtimes.gif` | **No** | Downloaded, unused |
| `bio.html` | `images/Jim-Raiders-1966.jpg` | `/assets/jim-valley/archival/jim-raiders-1966.jpg` | **Yes** | `BioPage.tsx`, `timeline.ts` |
| `bio.html` | `images/Harpo-Fang3.jpg` | `/assets/jim-valley/archival/harpo-fang3.jpg` | **No** | Downloaded, unused |
| `bio.html` | `images/Jim-16Magazine-1967.jpg` | `/assets/jim-valley/archival/jim-16magazine-1967.jpg` | **No** | Downloaded, unused |
| `bio.html` | `images/Jim-Try-Try-Try.jpg` | `/assets/jim-valley/archival/jim-try-try-try.jpg` | **Yes** | `BioPage.tsx`, `timeline.ts` |
| `bio.html` | `images/ShoestringOrchestra-and-Choir.jpg` | `/assets/jim-valley/archival/shoestringorchestra-and-choir.jpg` | **Yes** | `BioPage.tsx`, `timeline.ts` |
| `bio.html` | `images/jim-highsteppin.gif` | `/assets/jim-valley/archival/jim-highsteppin.gif` | **No** | Downloaded, unused |
| `bio.html` | `images/janice-wagner-bluehouse3.gif` | `/assets/jim-valley/archival/janice-wagner-bluehouse3.gif` | **No** | Downloaded, unused |
| `JVP.html` | `images/Jim Valley Project logo-2.jpg` | `/assets/jim-valley/band/jim-valley-project-logo-2.jpg` | **Yes** | `JvpPage.tsx` |
| `JVP.html` | `images/1.jpg` | `/assets/jim-valley/band/1.jpg` | **No** | Downloaded (`1042×754` band photo), currently **unused** on `JvpPage.tsx` |
| `JVP.html` | `images/JVP-main.jpg` | `/assets/jim-valley/band/jvp-main.jpg` | **Yes** | `HomePage.tsx`, `BioPage.tsx`, `JvpPage.tsx`, `timeline.ts` |
| `music.html` | `images/Jim -Don and the Goodtimes-400.jpg` | `/assets/jim-valley/archival/jim-don-and-the-goodtimes-400.jpg` | **Yes (on Bio)** | Used on `BioPage.tsx` & `timeline.ts`, not on `MusicPage.tsx` |
| `Hidden-Gems.html` | Front, Back, Inside Left, CD label | `public/assets/jim-valley/albums/...` & `gallery/...` | **Yes** | `albums.ts` (`coverImage`, `backCoverImage`, `extraImages`) |
| `TowardTheSacred.html` | Front (`TTS-Front Cover 3-600.jpg`), Back (`TTS-Back 4-600.jpg`) | `public/assets/jim-valley/albums/...` | **Yes** | `albums.ts`, `products.ts` |
| `Sit-Upon-the-Moon.html` | Front, Back, `Jim-young-and-old.jpg` | `public/assets/jim-valley/albums/...` & `portraits/...` | **Yes** | `albums.ts`, `HomePage.tsx`, `AboutJimPage.tsx` |
| `Garden-Faire.html` | Front, Back, Credits | `public/assets/jim-valley/albums/...` | **Yes** | `albums.ts` |
| `rolling-sea.html` | `Rolling Sea002.jpg`, `rolling-sea-backcover.gif` | `public/assets/jim-valley/albums/...` | **Yes** | `albums.ts`, `AlbumDetailPage.tsx` |
| `shop.html` | `rolling-sea-cover3.gif` | `/assets/jim-valley/albums/rolling-sea-cover3.gif` | **No** | `ShopPage.tsx` uses `rolling-sea002.jpg` instead |

---

## 3. Broken / Missing / Duplicated Asset Findings

- **Broken local asset paths:** `0` (verified by `verify-assets.ts`).
- **Placeholder / stock images:** `0` (all visuals come from downloaded original assets).
- **Duplicated filenames across sites:** `2` (`jim-age15.gif` and `don-and-the-goodtimes2.gif` appear on both `jimvalley.com` and `rainbowplanet.com`).
- **Low-resolution source caveats:** Several original web graphics (`jim-age15.gif` 190×250, `rolling-sea-backcover.gif` 218×300, `box-tapes.gif` 70×70) have small native dimensions; they are upscaled via Sharp Lanczos3 to 3840px masters (`aiUpscaled: false`) and should not be mistaken for native 4K photography.
