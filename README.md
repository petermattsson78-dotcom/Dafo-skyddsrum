# Dafo – Besiktningsprotokoll SK 16

Fristående webbapp (PWA) för besiktning av skyddsrum enligt MCF/MSB SK 16, med Dafo Brand AB:s logga, färger och avsändaruppgifter i PDF-rapporten.

Bygger på besiktningsprotokollet i Skyddsrumsspecialistens Sk16-app.

## Publicera
1. Lägg alla filer i roten av repot.
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Öppna adressen i mobilen och välj "Lägg till på hemskärmen".

## Filer
- `index.html`, `start.js` – framsidan: sök i skyddsrumsregistret, fyll i skyddsrumsnr, adress och uppdrag. Uppgifterna följer med in i protokollet.
- `protokoll/` – besiktningsprotokollet (`app.js`, `kontroller.js`, `hem.js`, `sw.js`)
- `fonts.js` – typsnittet Open Sans (SIL Open Font License) för appen och PDF:en
- `preview.js`, `pdf.worker.js` – förhandsgranskning av PDF
- `skyddsrum-register.json` – MCF:s öppna skyddsrumsregister (kopia)
- `sw.js` och `protokoll/sw.js` – offlinestöd. Höj `CACHE`-versionen vid varje uppdatering.
- `logo.jpg`, ikoner, `manifest.webmanifest`

Data sparas lokalt i telefonen under egna nycklar (`dafo-sk16-…`), skilt från Sk16-app.
