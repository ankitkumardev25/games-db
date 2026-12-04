import { useEffect, useState } from 'react'
import { Game } from '../data/games'
import PriceTag from './PriceTag'

interface Props {
  games: Game[]
  onOpen: (game: Game) => void
  paused: boolean
}

const Billboard = ({ games, onOpen, paused }: Props) => {
  const [index, setIndex] = useState(0)

  useEffect(() => setIndex(0), [games])

  useEffect(() => {
    if (paused || games.length < 2) return
    const t = setInterval(() => setIndex((i) => (i + 1) % games.length), 9000)
    return () => clearInterval(t)
  }, [games, paused])

  const game = games[index]
  if (!game) return null

  return (
    <section className="billboard" aria-label="Featured game">
      {games.map((g, i) => (
        <img
          key={g.id}
          className={`billboard-img${i === index ? ' visible' : ''}`}
          src={g.hero}
          alt=""
          loading={i === 0 ? 'eager' : 'lazy'}
        />
      ))}
      <div className="billboard-shade" />
      <div className="billboard-content" key={game.id}>
        {game.logo ? (
          <img className="billboard-logo" src={game.logo} alt={game.name} />
        ) : (
          <h1 className="billboard-title">{game.name}</h1>
        )}
        <div className="billboard-meta">
          {game.metacritic && <span className="match">{game.metacritic} Metascore</span>}
          <span>{game.released}</span>
          <span>{game.genres.join(' · ')}</span>
        </div>
        <p className="billboard-desc">{game.description}</p>
        <div className="billboard-actions">
          <a className="btn btn-primary" href={game.pcStore?.url ?? game.steamUrl} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
              <path d="M7 4v16l13-8z" fill="currentColor" />
            </svg>
            {game.isFree ? 'Play free' : 'Buy now'}
            {!game.isFree && game.price && <PriceTag price={game.price} size="sm" />}
          </a>
          <button className="btn btn-secondary" onClick={() => onOpen(game)}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
              <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M12 11v6M12 7.5v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            More info
          </button>
        </div>
      </div>
      {games.length > 1 && (
        <div className="billboard-dots">
          {games.map((g, i) => (
            <button
              key={g.id}
              className={i === index ? 'active' : ''}
              aria-label={`Show ${g.name}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Billboard
