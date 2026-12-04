// Downloads descriptions, prices, scores and artwork for every game in
// src/data/catalog.ts from the Steam store, and writes src/data/steam.json.
// Run with: npm run fetch-data
import { readFileSync, writeFileSync } from 'node:fs'

const root = new URL('..', import.meta.url)
const catalog = readFileSync(new URL('src/data/catalog.ts', root), 'utf8')
const ids = [...catalog.matchAll(/steamAppId: (\d+)/g)].map((m) => m[1])

const ASSETS = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const decode = (s) =>
  s
    .replace(/<[^>]+>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim()

const exists = async (url) => {
  try {
    const res = await fetch(url, { method: 'HEAD' })
    return res.ok
  } catch {
    return false
  }
}

const out = { fetchedAt: new Date().toISOString(), currency: 'USD', games: {} }

for (const id of ids) {
  const res = await fetch(`https://store.steampowered.com/api/appdetails?appids=${id}&cc=us&l=en`)
  const json = await res.json()
  if (!json[id]?.success) {
    console.warn(`Steam has no data for ${id}`)
    continue
  }
  const d = json[id].data
  const p = d.price_overview
  const [poster, hero, logo] = await Promise.all(
    ['library_600x900_2x.jpg', 'library_hero.jpg', 'logo.png'].map(async (f) =>
      (await exists(`${ASSETS}/${id}/${f}`)) ? `${ASSETS}/${id}/${f}` : null,
    ),
  )
  out.games[id] = {
    steamName: d.name,
    description: decode(d.short_description),
    developers: d.developers ?? [],
    publishers: d.publishers ?? [],
    isFree: d.is_free,
    price: p ? { initial: p.initial / 100, final: p.final / 100, discount: p.discount_percent } : null,
    metacritic: d.metacritic?.score ?? null,
    header: d.header_image,
    poster,
    hero: hero ?? d.screenshots?.[0]?.path_full ?? d.header_image,
    logo,
    screenshots: (d.screenshots ?? []).slice(0, 6).map((s) => ({ thumb: s.path_thumbnail, full: s.path_full })),
  }
  console.log(`✓ ${d.name}${poster ? '' : ' (no poster)'}${logo ? '' : ' (no logo)'}`)
  await sleep(400)
}

writeFileSync(new URL('src/data/steam.json', root), JSON.stringify(out, null, 2) + '\n')
console.log(`Wrote ${Object.keys(out.games).length} games`)
