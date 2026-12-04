import { GameQuery } from '../hooks/useGames'

const GameHeading = ({ query, count }: { query: GameQuery; count: number }) => {
  const parts = [query.platform, query.genre].filter(Boolean).join(' ')
  return (
    <div className="heading">
      <h1>{parts ? `${parts} Games` : 'All Games'}</h1>
      <p>
        {count} {count === 1 ? 'game' : 'games'}
        {query.searchText.trim() && <> matching “{query.searchText.trim()}”</>}
      </p>
    </div>
  )
}

export default GameHeading
