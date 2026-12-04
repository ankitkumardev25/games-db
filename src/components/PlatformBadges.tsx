import { Platform } from '../data/games'

const SHORT: Record<Platform, string> = {
  PC: 'PC',
  PlayStation: 'PS',
  Xbox: 'XB',
  Nintendo: 'NS',
  Mobile: 'MOB',
}

const PlatformBadges = ({ platforms }: { platforms: Platform[] }) => (
  <ul className="platforms" aria-label="Platforms">
    {platforms.map((p) => (
      <li key={p} title={p}>{SHORT[p]}</li>
    ))}
  </ul>
)

export default PlatformBadges
