interface Props {
  score: number | null
}

const CriticScore = ({ score }: Props) => {
  if (score === null) return <span className="score score-none" title="No critic score">—</span>
  const tier = score >= 90 ? 'high' : score >= 75 ? 'mid' : 'low'
  return (
    <span className={`score score-${tier}`} title="Metacritic score">
      {score}
    </span>
  )
}

export default CriticScore
