# Dafo – Besiktningsprotokoll SK 16

Fristående webbapp (PWA) för besiktning av skyddsrum enligt MCF/MSB SK 16, med Dafo Brand AB:s logga, färger och avsändaruppgifter i PDF-rapporten.

Bygger på besiktningsprotokollet i Skyddsrumsspecialistens Sk16-app.

## Publicera
1. Lägg alla filer i roten av repot.
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Öppna adressen i mobilen och välj "Lägg till på hemskärmen".

## Filer
- `index.html` – startsidan med Dafo-listen
- `app.js` – appen (logga, färger, avsändare och typsnitt i PDF är bytta)
- `fonts.js` – typsnittet Open Sans (SIL Open Font License) för appen och PDF:en
- `kontroller.js`, `hem.js` – sparade kontroller, foto och låsta utrymmen
- `preview.js`, `pdf.worker.js` – förhandsgranskning av PDF
- `sw.js` – offlinestöd. Höj `CACHE`-versionen vid varje uppdatering.
- `logo.jpg`, `icon-192.png`, `icon-512.png`, `manifest.webmanifest`

Data sparas lokalt i telefonen under egna nycklar (`dafo-sk16-…`), skilt från Sk16-app.
