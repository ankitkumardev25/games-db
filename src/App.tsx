import { useEffect, useState } from 'react'
import './App.css'
import GameDetails from './components/GameDetails'
import GameGrid from './components/GameGrid'
import GameHeading from './components/GameHeading'
import GenreList from './components/GenreList'
import NavBar from './components/NavBar'
import PlatformSelector from './components/PlatformSelector'
import SortSelector from './components/SortSelector'
import { Game } from './data/games'
import useGames, { GameQuery } from './hooks/useGames'

type Theme = 'light' | 'dark'

const initialTheme = (): Theme => {
  const saved = localStorage.getItem('theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function App() {
  const [query, setQuery] = useState<GameQuery>({
    genre: null,
    platform: null,
    sortOrder: 'relevance',
    searchText: '',
  })
  const [selected, setSelected] = useState<Game | null>(null)
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const games = useGames(query)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className="layout">
      <NavBar
        onSearch={(searchText) => setQuery((q) => ({ ...q, searchText }))}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />
      <aside>
        <GenreList
          selectedGenre={query.genre}
          onSelectGenre={(genre) => setQuery((q) => ({ ...q, genre }))}
        />
      </aside>
      <main>
        <GameHeading query={query} count={games.length} />
        <div className="filters">
          <PlatformSelector
            selectedPlatform={query.platform}
            onSelectPlatform={(platform) => setQuery((q) => ({ ...q, platform }))}
          />
          <SortSelector
            sortOrder={query.sortOrder}
            onSelectSortOrder={(sortOrder) => setQuery((q) => ({ ...q, sortOrder }))}
          />
        </div>
        <GameGrid games={games} onOpen={setSelected} />
        <footer>Sample data. Critic scores are approximate.</footer>
      </main>
      <GameDetails game={selected} onClose={() => setSelected(null)} />
    </div>
  )
}

export default App
