import { PLATFORMS, Platform } from '../data/games'

interface Props {
  selectedPlatform: Platform | null
  onSelectPlatform: (platform: Platform | null) => void
}

const PlatformSelector = ({ selectedPlatform, onSelectPlatform }: Props) => (
  <label className="select">
    <span>Platform</span>
    <select
      value={selectedPlatform ?? ''}
      onChange={(e) => onSelectPlatform((e.target.value || null) as Platform | null)}
    >
      <option value="">All platforms</option>
      {PLATFORMS.map((p) => (
        <option key={p} value={p}>{p}</option>
      ))}
    </select>
  </label>
)

export default PlatformSelector
