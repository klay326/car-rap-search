import './style.css'
import Fuse from 'fuse.js'
import songs from '../data/songs.json'

const rows = songs.flatMap((song) =>
  song.cars.map((car) => ({
    ...song,
    make: car.make,
    model: car.model,
    searchText: `${car.make} ${car.model}`.trim(),
  }))
)

const fuse = new Fuse(rows, {
  keys: [
    { name: 'make', weight: 0.4 },
    { name: 'model', weight: 0.3 },
    { name: 'songTitle', weight: 0.2 },
    { name: 'artist', weight: 0.1 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
})

const app = document.querySelector('#app')

app.innerHTML = `
  <header>
    <h1>Car <span>&rarr;</span> Rap Song Search</h1>
    <p>Search a car make or model, find the rap songs that name-check it.</p>
  </header>
  <input id="search" class="search-box" type="text" placeholder="Try &quot;Maybach&quot;, &quot;Impala&quot;, &quot;Rolls Royce&quot;..." autofocus />
  <div class="meta-row" id="meta"></div>
  <div class="results" id="results"></div>
`

const searchInput = document.querySelector('#search')
const resultsEl = document.querySelector('#results')
const metaEl = document.querySelector('#meta')

function dedupeBySong(matches) {
  const seen = new Map()
  for (const m of matches) {
    if (!seen.has(m.id)) seen.set(m.id, { ...m, cars: song(m.id).cars })
  }
  return [...seen.values()]
}

function song(id) {
  return songs.find((s) => s.id === id)
}

function render(list) {
  if (list.length === 0) {
    resultsEl.innerHTML = `<div class="empty">No songs found for that car — yet.</div>`
    return
  }

  resultsEl.innerHTML = list
    .map((s) => {
      const chips = s.cars
        .map((c) => `<span class="chip">${[c.make, c.model].filter(Boolean).join(' ')}</span>`)
        .join('')
      const unverified = s.verified
        ? ''
        : `<span class="unverified">unverified — please check the lyric</span>`
      return `
        <div class="card">
          <div class="card-top">
            <div class="card-title">${s.songTitle}</div>
            <div class="card-year">${s.year || ''}</div>
          </div>
          <div class="card-artist">${s.artist}</div>
          <div class="chips">${chips}</div>
          ${s.note ? `<div class="card-note">${s.note}</div>` : ''}
          <div class="card-footer">
            ${unverified}
            ${s.geniusUrl ? `<a href="${s.geniusUrl}" target="_blank" rel="noopener">lyrics ↗</a>` : '<span></span>'}
          </div>
        </div>
      `
    })
    .join('')
}

function search(query) {
  if (!query.trim()) {
    metaEl.textContent = `${songs.length} songs in the crate — start typing a car`
    render(songs)
    return
  }
  const matches = fuse.search(query).map((r) => r.item)
  const deduped = dedupeBySong(matches)
  metaEl.textContent = `${deduped.length} song${deduped.length === 1 ? '' : 's'} found`
  render(deduped)
}

searchInput.addEventListener('input', (e) => search(e.target.value))
search('')
