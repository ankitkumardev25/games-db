import { useEffect, useRef, useState } from 'react'
import { Game } from '../data/games'
import PlatformList from './PlatformList'
import PriceTag from './PriceTag'
import WhereToBuy from './WhereToBuy'

interface Props {
  game: Game | null
  onClose: () => void
}

const GameModal = ({ game, onClose }: Props) => {
  const ref = useRef<HTMLDialogElement>(null)
  const [shot, setShot] = useState<string | null>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (game && !dialog.open) dialog.showModal()
    if (!game && dialog.open) dialog.close()
    document.documentElement.style.overflow = game ? 'hidden' : ''
    setShot(null)
    dialog.scrollTop = 0
  }, [game])

  return (
    <dialog
      ref={ref}
      className="modal"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={game?.name}
    >
      {game && (
        <div className="modal-inner">
          <div className="modal-hero">
            <img src={shot ?? game.hero} alt="" />
            <div className="modal-hero-shade" />
            <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
            <div className="modal-hero-content">
              {game.logo ? <img className="modal-logo" src={game.logo} alt={game.name} /> : <h2>{game.name}</h2>}
              <a className="btn btn-primary" href={game.pcStore?.url ?? game.steamUrl} target="_blank" rel="noreferrer">
                {game.isFree ? 'Play free' : 'Buy now'}
                {!game.isFree && game.price && <PriceTag price={game.price} size="sm" />}
              </a>
            </div>
          </div>

          <div className="modal-body">
            <div className="modal-main">
              <h2 className="modal-title">{game.name}</h2>
              <div className="modal-meta">
                {game.metacritic && <span className="match">{game.metacritic} Metascore</span>}
                <span>{game.released}</span>
                {game.price && game.price.discount > 0 && <span className="sale">On sale</span>}
              </div>
              <p className="modal-desc">{game.description}</p>
              {game.screenshots.length > 0 && (
                <div className="shots">
                  {game.screenshots.map((s) => (
                    <button
                      key={s.full}
                      className={shot === s.full ? 'active' : ''}
                      onClick={() => setShot(s.full)}
                      aria-label="Show screenshot"
                    >
                      <img src={s.thumb} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <aside className="modal-side">
              <p><span className="label">Play on:</span></p>
              <PlatformList platforms={game.platforms} full />
              <p><span className="label">Genres:</span> {game.genres.join(', ')}</p>
              <p><span className="label">Developer:</span> {game.developer}</p>
            </aside>
          </div>

          <div className="modal-body">
            <WhereToBuy game={game} />
          </div>
        </div>
      )}
    </dialog>
  )
}

export default GameModal
