---
description: "Brand assets shipped by the The Detail Shop design system (logos, icons, illustrations, photography, fonts, videos) with exact import paths. Read before adding any logo, icon, illustration, image, video, or font to the app: use these real assets instead of placeholders, stock photos, or generated images."
---

# The Detail Shop — Assets

These files are copied into `src/design-system/{slug}/assets/` in this project — never generate, placeholder, or substitute an asset that exists here.

Raw files import directly, e.g. `import logo from "@/design-system/{slug}/assets/logos/logo.svg"`.
R2 pointer files (`.asset.json`) are imported as JSON — use the `url` property, e.g. `import hero from "@/design-system/{slug}/assets/hero.png.asset.json"` then `<img src={hero.url} />`.
The full machine-readable catalog lives in this library's `design-system.json` (`assets` array).

## Logos

- `@/design-system/{slug}/assets/logos/detail-shop-crest.png` (png)
- `@/design-system/{slug}/assets/photos/logo.png.asset.json` (png, R2 pointer)

## Fonts

- `@/design-system/{slug}/assets/fonts/barlow-400.woff2` (woff2)
- `@/design-system/{slug}/assets/fonts/barlow-500.woff2` (woff2)
- `@/design-system/{slug}/assets/fonts/barlow-600.woff2` (woff2)
- `@/design-system/{slug}/assets/fonts/barlow-condensed-600-italic.woff2` (woff2)
- `@/design-system/{slug}/assets/fonts/barlow-condensed-600.woff2` (woff2)
- `@/design-system/{slug}/assets/fonts/barlow-condensed-700-italic.woff2` (woff2)
- `@/design-system/{slug}/assets/fonts/barlow-condensed-800-italic.woff2` (woff2)

## Videos

- `@/design-system/{slug}/assets/photos/cadillac-finish.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-gmc-at4-silent.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/gmc-truck-blurred-plates.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/kia-finish.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/motorcycle-finish.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-blue-sports-car-9414.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-blue-sports-car-9415.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-blue-sports-car-9417.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-cadillac-0391.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-cadillac-0395.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-corvette-0601.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-corvette-0607.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-mercedes-1391.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-mercedes-1395.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-mercedes-1398.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-orange-truck-0646.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-orange-truck-0660.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-orange-truck-0669.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-orange-truck-0670.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-panel-1175.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-tacoma-4540.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-tacoma-4544.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-tacoma-4545.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/paint-white-cadillac-0125.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/photos/toyota-gr-corolla-finish.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/videos/crest-showcase-2160.mp4.asset.json` (mp4, R2 pointer)
- `@/design-system/{slug}/assets/videos/crest-showcase-poster.jpg.asset.json` (jpg, R2 pointer)

## Images

- `@/design-system/{slug}/assets/photos/cadillac-poster.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-black-mclaren.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-black-rolloff.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-corvette-orange.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-excavator.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-f350.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-fire-truck.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-gmc-at4-poster.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-gmc-hd.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-gray-harley.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-gray-motorcycle.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-hero-blue-corvette.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-jeep.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-mercedes-gls.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-motorcycle.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-mower.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-peterbilt-tow.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/ceramic-water-beading.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/cert-doug-master-trainer.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/cert-josh-applicator.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/charcoal-shiplap.png.asset.json` (png, R2 pointer)
- `@/design-system/{slug}/assets/photos/charcoal-weathered-brick.png.asset.json` (png, R2 pointer)
- `@/design-system/{slug}/assets/photos/contact-porsche-carbon-hood.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/correction-bmw-m3.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/correction-charger.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/correction-f250.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/correction-ferrari.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/correction-lexus.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/correction-ram.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/correction-super-bee.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/correction-trike.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/dark-gray-plank-floor.png.asset.json` (png, R2 pointer)
- `@/design-system/{slug}/assets/photos/detail-black-mercedes-amg.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/detail-gmc-at4.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/detail-gmc-denali.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/detail-gt500.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/detail-lexus-rc.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/detail-porsche-911.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/detail-ram-trx.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/detail-raptor-after.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/detail-raptor-before.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/detail-rear-seats-after.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/detail-rear-seats-before.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/detail-tacoma-front-after.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/detail-tacoma-front-before.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/doug-polishing.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/front-seats-after.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/front-seats-before.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/g-bel-air.jpg.asset.json` (jpg, R2 pointer)
- `@/design-system/{slug}/assets/photos/g-bmw-e9.jpg.asset.json` (jpg, R2 pointer)
- …and 136 more — full list in `design-system.json`

