# Kevin nav app

Phone website for the Kevin de Kievit treasure hunt. Families scan a QR code on the birdhouse,
which opens the page for their team's current step: `/<step-slug>?team=<color>-<animal>-<object>`

```
npm install
npm run dev
```

- Steps (slug, text, target coordinates): `src/content/steps.ts`
- Map image and corner coordinates: `src/content/map.ts`
- UI text (Dutch): `src/content/ui.nl.ts`
- Avatar options: `src/shared/Avatar/avatarOptions.ts`
- Geolocation only works on https:// or localhost.
