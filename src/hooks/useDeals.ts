import { useEffect, useState } from 'react'
import { Deal, getDeals } from '../lib/cheapshark'

type State = { status: 'idle' | 'loading' } | { status: 'done'; deals: Deal[] } | { status: 'error' }

const useDeals = (steamAppId: number | null, enabled: boolean): State => {
  const [state, setState] = useState<State>({ status: 'idle' })
  useEffect(() => {
    if (!steamAppId || !enabled) return setState({ status: 'idle' })
    let cancelled = false
    setState({ status: 'loading' })
    getDeals(steamAppId).then(
      (deals) => !cancelled && setState({ status: 'done', deals }),
      () => !cancelled && setState({ status: 'error' }),
    )
    return () => {
      cancelled = true
    }
  }, [steamAppId, enabled])
  return state
}

export default useDeals
