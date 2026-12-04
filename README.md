# Games DB

A streaming-style game browser built with React, TypeScript and Vite. Browse 60 popular games
with real artwork, descriptions and prices, see which platforms each one runs on, and find
where to buy it.

![Home page](docs/screenshot-home.png)

![Game details with stores and live deals](docs/screenshot-details.png)

## Features

- **Featured banner** that rotates through highlighted games, with buy and info buttons
- **Rows you scroll sideways**: Top 10, On Sale Now, New Releases, Free to Play, Under $15 and genre rows
- **Platform tabs** (PC, PlayStation, Xbox, Switch, Mobile) that filter every row
- **Search** by title, studio or genre
- **Game details**: description, screenshots, Metascore, developer and the platforms you can play on
- **Where to buy**: Steam price (with sale discount), links to the PlayStation Store, Microsoft Store,
  Nintendo eShop and Google Play, plus **live PC prices across stores** (GOG, Fanatical,
  Green Man Gaming, …) from the [CheapShark API](https://apidocs.cheapshark.com/)
- Works on phones and desktops

## Run it

```bash
npm install
npm run dev         # dev server
npm run build       # type-check and production build
npm run fetch-data  # refresh artwork, descriptions and prices from Steam
```

## Where the data comes from

| What | Source | When |
| --- | --- | --- |
| Posters, banners, logos, screenshots, descriptions, Steam price, Metascore | Steam store API | When you run `npm run fetch-data`; saved to `src/data/steam.json` |
| Price at other PC stores | CheapShark API | Live, when you open a game |
| Genres, release year, platforms | `src/data/catalog.ts` | Hand-written |

Steam prices are US prices on the date the data was fetched (shown in the footer). Console prices
vary by region, so the console stores are links rather than prices.

To add a game, add an entry to `src/data/catalog.ts` with its Steam app ID (the number in its
Steam store URL) and run `npm run fetch-data`.

## Project layout

```
scripts/fetch-steam.mjs   downloads Steam data into src/data/steam.json
src/
  data/catalog.ts         the game list: genres, platforms, release years
  data/games.ts           joins the catalog with the Steam data
  lib/stores.ts           store links for each platform
  lib/cheapshark.ts       live PC deals
  components/             Header, Billboard, Row, PosterCard, GameModal, WhereToBuy, …
  App.tsx                 builds the rows and holds page state
```

Game titles and artwork belong to their publishers.
