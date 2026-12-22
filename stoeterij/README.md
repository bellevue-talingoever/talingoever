# Website Stoeterij Haalstra

Statische website (geen server of database nodig). Openen via een webserver, bijv. GitHub Pages, Netlify of uw eigen hosting.

## Paarden toevoegen of wijzigen
Alles staat in **`data/paarden.js`**: per paard naam, geboortedatum, stamboek, predicaten, vader/moeder,
stamboom (3 generaties), keuringen, UELN, chipnummer, foto's en video's. Bovenaan staan ook e-mail en telefoon.

- Eigen foto's: zet ze in `media/` en verwijs ernaar, bijv. `'media/jelte-1.jpg'`.
- Video's: `{ type: 'youtube', id: '...' }` of `{ type: 'mp4', src: 'media/film.mp4' }`.
- Verwijder `voorbeeld: true` bij echte paarden (dan verdwijnt het label "Voorbeeld").
- Elk paard krijgt automatisch een eigen pagina: `paard.html?id=<id>`.

## Scripts opnieuw bouwen (alleen bij wijzigen van `src/`)
```bash
npm i three lenis esbuild
npx esbuild src/main.js --bundle --minify --format=esm --outfile=js/main.min.js
```
