import { Game, Platform, Price } from '../data/games'

export interface StoreLink {
  store: string
  platform: Platform
  url: string
  /** Known price; undefined means the store has to be checked. */
  price?: Price | 'Free'
}

const q = encodeURIComponent

export const storeLinks = (game: Game): StoreLink[] =>
  game.platforms.flatMap((platform): StoreLink[] => {
    switch (platform) {
      case 'PC':
        if (game.pcStore)
          return [{ store: game.pcStore.name, platform, url: game.pcStore.url, price: game.isFree ? 'Free' : undefined }]
        return [{ store: 'Steam', platform, url: game.steamUrl, price: game.isFree ? 'Free' : game.price ?? undefined }]
      case 'PlayStation':
        return [{ store: 'PlayStation Store', platform, url: `https://store.playstation.com/en-us/search/${q(game.name)}`, price: game.isFree ? 'Free' : undefined }]
      case 'Xbox':
        return [{ store: 'Microsoft Store', platform, url: `https://www.xbox.com/en-US/search/shop/games?q=${q(game.name)}`, price: game.isFree ? 'Free' : undefined }]
      case 'Nintendo':
        return [{ store: 'Nintendo eShop', platform, url: `https://www.nintendo.com/us/search/#q=${q(game.name)}&p=1&cat=gme&sort=df`, price: game.isFree ? 'Free' : undefined }]
      case 'Mobile':
        return [{ store: 'Google Play', platform, url: `https://play.google.com/store/search?q=${q(game.name)}&c=apps` }]
    }
  })
