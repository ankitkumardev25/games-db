# Games DB

A React + TypeScript (Vite) app for browsing video games.

![Games DB](docs/screenshot-home.png)

## Features

- Browse 46 well-known games as cards with platform badges and critic scores
- Filter by genre (sidebar) and platform
- Sort by name, release date or critic score
- Search by game title or studio
- Details dialog for each game
- Light and dark themes (remembers your choice)
- Responsive layout: genres turn into a scrollable chip row on phones

## Run it

```bash
npm install
npm run dev      # dev server
npm run build    # type-check and production build
```

## Project layout

```
src/
  data/games.ts        game data and types (sample data; scores are approximate)
  hooks/useGames.ts    filtering, searching and sorting
  components/          NavBar, SearchInput, GenreList, PlatformSelector,
                       SortSelector, GameHeading, GameGrid, GameCard,
                       GameCover, PlatformBadges, CriticScore, GameDetails
  App.tsx              page layout and query state
```

The data lives in one file and is read through `useGames`, so it can later be
replaced with a real API (for example RAWG) without changing the components.
