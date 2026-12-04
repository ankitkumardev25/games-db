import { Platform } from '../data/games'

const LABEL: Record<Platform, string> = {
  PC: 'PC',
  PlayStation: 'PS',
  Xbox: 'Xbox',
  Nintendo: 'Switch',
  Mobile: 'Mobile',
}

const PlatformList = ({ platforms, full = false }: { platforms: Platform[]; full?: boolean }) => (
  <ul className={`platform-list${full ? ' platform-list-full' : ''}`} aria-label="Platforms">
    {platforms.map((p) => (
      <li key={p} title={p}>{full ? (p === 'Nintendo' ? 'Nintendo Switch' : p) : LABEL[p]}</li>
    ))}
  </ul>
)

export default PlatformList
