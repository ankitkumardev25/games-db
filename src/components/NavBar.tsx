import SearchInput from './SearchInput'

interface Props {
  onSearch: (text: string) => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

const NavBar = ({ onSearch, theme, onToggleTheme }: Props) => (
  <header className="navbar">
    <a className="logo" href="/" aria-label="Games DB home">
      <span className="logo-mark">GD</span>
      <span className="logo-text">Games DB</span>
    </a>
    <SearchInput onSearch={onSearch} />
    <button
      className="theme-toggle"
      onClick={onToggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  </header>
)

export default NavBar
