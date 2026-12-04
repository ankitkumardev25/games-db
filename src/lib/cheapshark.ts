// Live PC prices across stores (Steam, GOG, Epic, Fanatical, …) from the CheapShark API.
const API = 'https://www.cheapshark.com/api/1.0'

export interface Deal {
  store: string
  price: number
  retailPrice: number
  savings: number
  url: string
}

let storeNames: Promise<Record<string, string>> | null = null
const getStoreNames = () =>
  (storeNames ??= fetch(`${API}/stores`)
    .then((r) => r.json())
    .then((stores: { storeID: string; storeName: string }[]) =>
      Object.fromEntries(stores.map((s) => [s.storeID, s.storeName])),
    )
    .catch((e) => {
      storeNames = null
      throw e
    }))

const cache = new Map<number, Promise<Deal[]>>()

const load = async (steamAppId: number): Promise<Deal[]> => {
  const matches: { gameID: string }[] = await fetch(`${API}/games?steamAppID=${steamAppId}`).then((r) => r.json())
  if (!matches.length) return []
  const [names, info] = await Promise.all([
    getStoreNames(),
    fetch(`${API}/games?id=${matches[0].gameID}`).then((r) => r.json()),
  ])
  const deals: Deal[] = (info.deals ?? []).map(
    (d: { storeID: string; dealID: string; price: string; retailPrice: string; savings: string }) => ({
      store: names[d.storeID] ?? `Store ${d.storeID}`,
      price: Number(d.price),
      retailPrice: Number(d.retailPrice),
      savings: Math.round(Number(d.savings)),
      url: `https://www.cheapshark.com/redirect?dealID=${d.dealID}`,
    }),
  )
  return deals.sort((a, b) => a.price - b.price)
}

export const getDeals = (steamAppId: number) => {
  let p = cache.get(steamAppId)
  if (!p) {
    p = load(steamAppId)
    p.catch(() => cache.delete(steamAppId))
    cache.set(steamAppId, p)
  }
  return p
}
