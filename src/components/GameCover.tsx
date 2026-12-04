import { Game } from '../data/games'

// Generated cover art: a gradient seeded by the game's name, with its initials.
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)

const initials = (name: string) =>
  name
    .replace(/[^A-Za-z0-9 ]/g, '')
    .split(' ')
    .filter((w) => w && !['The', 'of', 'the', 'A'].includes(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

const GameCover = ({ game }: { game: Game }) => {
  const h = hash(game.name)
  const hue = h % 360
  const hue2 = (hue + 40 + (h % 80)) % 360
  return (
    <div
      className="cover"
      style={{
        background: `linear-gradient(135deg, hsl(${hue} 70% 45%), hsl(${hue2} 75% 25%))`,
      }}
      aria-hidden
    >
      <span>{initials(game.name)}</span>
    </div>
  )
}

export default GameCover
