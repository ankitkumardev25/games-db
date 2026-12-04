import { useMemo, useState } from 'react'
import './App.css'
import Billboard from './components/Billboard'
import GameModal from './components/GameModal'
import Header from './components/Header'
import Row from './components/Row'
import SearchResults from './components/SearchResults'
import { GAMES, Game, Genre, Platform, PRICES_FETCHED_AT } from './data/games'

const FEATURED_IDS = [1903340, 1245620, 1086940, 1030300, 1091500, 2358720, 1593500, 1364780]

const byScore = (a: Game, b: Game) => (b.metacritic ?? 0) - (a.metacritic ?? 0)
const hasGenre = (...genres: Genre[]) => (g: Game) => g.genres.some((x) => genres.includes(x))

interface RowDef {
  title: string
  games: Game[]
  ranked?: boolean
}

const buildRows = (games: Game[], platformLabel: string): RowDef[] =>
  [
    { title: `Top 10 ${platformLabel}Games`, games: [...games].sort(byScore).slice(0, 10), ranked: true },
    {
      title: 'On Sale Now',
      games: games.filter((g) => (g.price?.discount ?? 0) > 0).sort((a, b) => b.price!.discount - a.price!.discount),
    },
    { title: 'New Releases', games: games.filter((g) => g.released >= 2023).sort((a, b) => b.released - a.released) },
    { title: 'Free to Play', games: games.filter((g) => g.isFree) },
    { title: 'Epic RPGs', games: games.filter(hasGenre('RPG')) },
    { title: 'Action & Adventure', games: games.filter(hasGenre('Action', 'Adventure')) },
    { title: 'Shooters', games: games.filter(hasGenre('Shooter')) },
    { title: 'Under $15', games: games.filter((g) => !g.isFree && g.price && g.price.final <= 15) },
    { title: 'Indie Gems', games: games.filter(hasGenre('Indie')) },
    { title: 'Strategy & Puzzle', games: games.filter(hasGenre('Strategy', 'Puzzle')) },
    { title: 'Platformers', games: games.filter(hasGenre('Platformer')) },
    { title: 'Racing, Sports & Fighting', games: games.filter(hasGenre('Racing', 'Sports', 'Fighting')) },
    { title: 'Simulation & Sandbox', games: games.filter(hasGenre('Simulation')) },
  ].filter((r) => r.games.length >= 2)

function App() {
  const [platform, setPlatform] = useState<Platform | null>(null)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Game | null>(null)

  const games = useMemo(() => (platform ? GAMES.filter((g) => g.platforms.includes(platform)) : GAMES), [platform])

  const featured = useMemo(() => {
    const picks = FEATURED_IDS.map((id) => games.find((g) => g.id === id)).filter((g): g is Game => !!g)
    return picks.length >= 3 ? picks : [...games].sort(byScore).slice(0, 6)
  }, [games])

  const platformLabel = platform ? `${platform === 'Nintendo' ? 'Switch' : platform} ` : ''
  const rows = useMemo(() => buildRows(games, platformLabel), [games, platformLabel])

  const query = search.trim().toLowerCase()
  const results = useMemo(
    () =>
      query
        ? games.filter((g) =>
            [g.name, g.developer, ...g.genres].some((s) => s.toLowerCase().includes(query)),
          )
        : [],
    [games, query],
  )

  return (
    <>
      <Header platform={platform} onSelectPlatform={setPlatform} search={search} onSearch={setSearch} />
      {query ? (
        <main className="page page-search">
          <SearchResults query={search.trim()} games={results} onOpen={setSelected} />
        </main>
      ) : (
        <>
          <Billboard games={featured} onOpen={setSelected} paused={!!selected} />
          <main className="page rows">
            {rows.map((r) => (
              <Row key={r.title} title={r.title} games={r.games} ranked={r.ranked} onOpen={setSelected} />
            ))}
          </main>
        </>
      )}
      <footer className="footer">
        <p>
          Artwork, descriptions and Steam prices (US) from the Steam store, last updated{' '}
          {PRICES_FETCHED_AT.toLocaleDateString('en-US', { dateStyle: 'medium' })}. Live PC deals from CheapShark.
          Console prices vary by region; store links open each store.
        </p>
        <p>Game titles and artwork belong to their respective publishers.</p>
      </footer>
      <GameModal game={selected} onClose={() => setSelected(null)} />
    </>
  )
}

export default App
