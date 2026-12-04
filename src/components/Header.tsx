import { useEffect, useRef, useState } from 'react'
import { Platform, PLATFORMS } from '../data/games'

interface Props {
  platform: Platform | null
  onSelectPlatform: (p: Platform | null) => void
  search: string
  onSearch: (text: string) => void
}

const TAB_LABEL: Record<Platform, string> = {
  PC: 'PC',
  PlayStation: 'PlayStation',
  Xbox: 'Xbox',
  Nintendo: 'Switch',
  Mobile: 'Mobile',
}

const Header = ({ platform, onSelectPlatform, search, onSearch }: Props) => {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus()
  }, [searchOpen])

  const tabs: (Platform | null)[] = [null, ...PLATFORMS]

  return (
    <header className={`header${scrolled ? ' header-solid' : ''}`}>
      <button className="brand" onClick={() => { onSelectPlatform(null); onSearch(''); window.scrollTo({ top: 0 }) }}>
        GAMES<span>DB</span>
      </button>
      <nav className="tabs" aria-label="Platforms">
        {tabs.map((p) => (
          <button
            key={p ?? 'all'}
            className={p === platform ? 'tab active' : 'tab'}
            aria-pressed={p === platform}
            onClick={() => onSelectPlatform(p)}
          >
            {p ? TAB_LABEL[p] : 'Home'}
          </button>
        ))}
      </nav>
      <div className={`search${searchOpen || search ? ' search-open' : ''}`}>
        <button
          className="search-btn"
          aria-label="Search"
          onClick={() => (searchOpen && !search ? setSearchOpen(false) : setSearchOpen(true))}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <input
          ref={inputRef}
          type="search"
          placeholder="Games, studios, genres"
          aria-label="Search games"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          onBlur={() => !search && setSearchOpen(false)}
        />
      </div>
    </header>
  )
}

export default Header
