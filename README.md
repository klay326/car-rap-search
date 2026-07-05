# Car → Rap Song Search

(name TBD)

Search a car make/model, find rap songs that mention it. 100% free/open source stack:

- [Vite](https://vite.dev/) (build tool)
- [Fuse.js](https://www.fusejs.io/) (fuzzy client-side search, MIT license)
- Static JSON dataset, no backend, no API keys required to run

## Running locally

```
npm install
npm run dev
```

## Data

All song data lives in [`data/songs.json`](data/songs.json). Each entry:

```json
{
  "id": "unique-slug",
  "songTitle": "Song Name",
  "artist": "Artist Name",
  "year": 2012,
  "cars": [{ "make": "Lamborghini", "model": "Aventador" }],
  "note": "Short context, not a copied lyric.",
  "geniusUrl": "https://genius.com/...",
  "verified": true
}
```

- `model` can be `""` if the song only references the brand generically.
- `verified: false` flags entries pulled from memory/recall that haven't been double-checked against the actual lyrics — treat those as leads, not facts, until confirmed.
- Deliberately **no verbatim lyrics** are stored, both to avoid copyright issues and because paraphrased context is easier to keep accurate than a misremembered quote.

### The seed dataset is small on purpose

It currently has ~11 entries covering songs I could recall with real confidence (mostly ones where the car is in the title). This is meant as a working demo, not a complete catalog — given you actually know rap catalogs and car models, you're better positioned to grow this accurately than I am from memory alone.

Good free ways to find more entries to add:
- [Genius.com](https://genius.com) search — search a car model name, browse matching songs/annotations.
- [Genius API](https://docs.genius.com/) — free developer access token, useful for scripting search-by-keyword later.
- [WhoSampled](https://www.whosampled.com/) and hip-hop press "best car songs" roundups (Complex, XXL, etc.) as research leads.

Just append new objects to `data/songs.json` — the search index rebuilds automatically.

## Deploying for free

This builds to static files (`npm run build` → `dist/`), so it can be hosted at no cost on GitHub Pages, Cloudflare Pages, or Netlify's free tier.
