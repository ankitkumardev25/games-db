import { Price } from '../data/games'
import { formatPrice } from '../lib/format'

interface Props {
  price: Price | 'Free' | null | undefined
  size?: 'sm' | 'md'
}

const PriceTag = ({ price, size = 'md' }: Props) => {
  if (price === 'Free') return <span className={`price price-${size} price-free`}>Free to play</span>
  if (!price) return null
  return (
    <span className={`price price-${size}`}>
      {price.discount > 0 && (
        <>
          <span className="price-discount">-{price.discount}%</span>
          <s className="price-was">{formatPrice(price.initial)}</s>
        </>
      )}
      <span className="price-now">{formatPrice(price.final)}</span>
    </span>
  )
}

export default PriceTag
