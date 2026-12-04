import { useRef } from 'react'
import { Game } from '../data/games'
import PosterCard from './PosterCard'

interface Props {
  title: string
  games: Game[]
  onOpen: (game: Game) => void
  ranked?: boolean
}

const Row = ({ title, games, onOpen, ranked = false }: Props) => {
  const track = useRef<HTMLDivElement>(null)
  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  return (
    <section className="row" aria-label={title}>
      <h2>{title}</h2>
      <div className="row-viewport">
        <button className="row-arrow row-arrow-left" aria-label={`Scroll ${title} left`} onClick={() => scroll(-1)}>‹</button>
        <div className="row-track" ref={track}>
          {games.map((g, i) => (
            <PosterCard key={g.id} game={g} onOpen={onOpen} rank={ranked ? i + 1 : undefined} />
          ))}
        </div>
        <button className="row-arrow row-arrow-right" aria-label={`Scroll ${title} right`} onClick={() => scroll(1)}>›</button>
      </div>
    </section>
  )
}

export default Row
