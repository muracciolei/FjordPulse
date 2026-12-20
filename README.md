# FjordPulse

**C++ og norsk ingeniørkunst** — et interaktivt dypdykk i C++20, WebAssembly og kraftbalansen som holder Norge oppe.

🌐 **Live:** https://muracciolei.github.io/FjordPulse/

## Om prosjektet

FjordPulse er en installerbar PWA (norsk / engelsk) som kjører en ekte C++-kjerne direkte i nettleseren:

- **Simulator (`#simulator`)** — juster temperatur, vind og vannmagasin og se hvordan frekvens, kraftbalanse, reserve og CO₂ endrer seg. Beregningene gjøres av `grid_core.wasm`, en frittstående C++20-kjerne uten avhengigheter.
- **Under panseret (`#koden`)** — les kildekoden til `grid_core.cpp`, WebAssembly-lasteren og service workeren.
- **LinkedIn-studio (`#linkedin`)** — lag tekst og bilde til et LinkedIn-innlegg.
- **Feltnotater** — tre korte artikler om vannkraft, fjordkryssinger og dyphavsteknologi.
- **Offline** — en service worker forhåndscacher hele appen, så den fungerer uten nett etter første besøk. Kan installeres som app på mobil og desktop.

## Teknologi

- C++20 → WebAssembly (`wasm/grid_core.wasm`, 0 importer)
- Statisk HTML/CSS/JS uten rammeverk (`assets/app.js`, `assets/style.css`)
- PWA: `manifest.webmanifest` + service worker (`sw.js`)
- Lokale fonter (woff2) og bilder (webp) — ingen eksterne avhengigheter i drift

## Mappestruktur

```
index.html              Hovedside (norsk/enkelt innhold, i18n i JS)
manifest.webmanifest    PWA-manifest
sw.js                   Service worker (offline-cache)
assets/app.js           Applikasjonskode (simulator, i18n, studio, kodeviser)
assets/style.css        Stiler
wasm/grid_core.wasm     C++-kjernen kompilert til WebAssembly
icons/                  App-ikoner
images/                 Illustrasjoner (webp)
fonts/                  Selvhostede fonter
og-image.png            Sosialt delebilde
scripts/                Hjelpeskript (deploy til gh-pages)
.nojekyll               Deaktiverer Jekyll på GitHub Pages
```

## Kjøre lokalt

Siden er helt statisk og krever ingen byggesteg. Server mappen med en hvilken som helst statisk webserver, for eksempel:

```bash
python3 -m http.server 8080
# åpne http://localhost:8080/
```

## Deploy til GitHub Pages

Repoet inneholder den ferdigbygde statiske nettsiden, uten byggesteg.

- `main` — kildekoden og hele prosjektet.
- `gh-pages` — den publiserte nettsiden (GitHub Pages-kilde).
- Adresse: https://muracciolei.github.io/FjordPulse/

Etter en endring i `main` publiserer du på nytt med:

```bash
./scripts/deploy-gh-pages.sh
```

Skriptet kopierer de statiske filene til en midlertidig mappe og force-pusher dem til `gh-pages`. GitHub Pages bygger og publiserer automatisk.

Alle stier i `index.html`, `manifest.webmanifest`, `sw.js`, `assets/app.js` og `assets/style.css` er relative, slik at appen fungerer både under en undermappe (`/FjordPulse/`) og i roten av et domene. `og:image` og `twitter:image` peker på den absolutte GitHub Pages-adressen.

## Merk

Modellen er en pedagogisk illustrasjon, ikke driftstall for det norske kraftnettet.
