import { useEffect, useRef } from 'react'
import { Game } from '../data/games'
import CriticScore from './CriticScore'
import GameCover from './GameCover'

interface Props {
  game: Game | null
  onClose: () => void
}

const GameDetails = ({ game, onClose }: Props) => {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (game && !dialog.open) dialog.showModal()
    if (!game && dialog.open) dialog.close()
  }, [game])

  return (
    <dialog
      ref={ref}
      className="details"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {game && (
        <>
          <GameCover game={game} />
          <div className="details-body">
            <button className="close" onClick={onClose} aria-label="Close">✕</button>
            <h2>{game.name}</h2>
            <dl>
              <dt>Released</dt>
              <dd>{game.released}</dd>
              <dt>Developer</dt>
              <dd>{game.developer}</dd>
              <dt>Genres</dt>
              <dd>{game.genres.join(', ')}</dd>
              <dt>Platforms</dt>
              <dd>{game.platforms.join(', ')}</dd>
              <dt>Critic score</dt>
              <dd><CriticScore score={game.metacritic} /></dd>
            </dl>
          </div>
        </>
      )}
    </dialog>
  )
}

export default GameDetails
