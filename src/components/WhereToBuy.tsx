import { Game } from '../data/games'
import useDeals from '../hooks/useDeals'
import { formatPrice } from '../lib/format'
import { storeLinks } from '../lib/stores'
import PriceTag from './PriceTag'

const WhereToBuy = ({ game }: { game: Game }) => {
  const links = storeLinks(game)
  const deals = useDeals(game.id, !game.isFree && game.platforms.includes('PC'))

  return (
    <section className="buy">
      <h3>Where to buy</h3>
      <ul className="buy-list">
        {links.map((l) => (
          <li key={l.store}>
            <div>
              <span className="buy-store">{l.store}</span>
              <span className="buy-platform">{l.platform === 'Nintendo' ? 'Nintendo Switch' : l.platform}</span>
            </div>
            {l.price ? <PriceTag price={l.price} size="sm" /> : <span className="buy-check">See price in store</span>}
            <a className="btn btn-small" href={l.url} target="_blank" rel="noreferrer">
              {l.price === 'Free' ? 'Get' : 'Buy'}
            </a>
          </li>
        ))}
      </ul>

      {deals.status !== 'idle' && (
        <>
          <h3>
            Live PC deals <span className="live-dot" aria-hidden /> <span className="buy-sub">from CheapShark</span>
          </h3>
          {deals.status === 'loading' && <p className="buy-note">Checking stores…</p>}
          {deals.status === 'error' && <p className="buy-note">Couldn't load live deals right now.</p>}
          {deals.status === 'done' && deals.deals.length === 0 && (
            <p className="buy-note">No other PC store deals found.</p>
          )}
          {deals.status === 'done' && deals.deals.length > 0 && (
            <ul className="buy-list">
              {deals.deals.slice(0, 6).map((d, i) => (
                <li key={d.url}>
                  <div>
                    <span className="buy-store">{d.store}</span>
                    <span className="buy-platform">PC{i === 0 && ' · Lowest price'}</span>
                  </div>
                  <span className="price price-sm">
                    {d.savings > 0 && (
                      <>
                        <span className="price-discount">-{d.savings}%</span>
                        <s className="price-was">{formatPrice(d.retailPrice)}</s>
                      </>
                    )}
                    <span className="price-now">{formatPrice(d.price)}</span>
                  </span>
                  <a className="btn btn-small" href={d.url} target="_blank" rel="noreferrer">Buy</a>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}

export default WhereToBuy
