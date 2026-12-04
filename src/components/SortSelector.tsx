import { SortOrder } from '../hooks/useGames'

interface Props {
  sortOrder: SortOrder
  onSelectSortOrder: (order: SortOrder) => void
}

const ORDERS: { value: SortOrder; label: string }[] = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'name', label: 'Name' },
  { value: '-released', label: 'Release date' },
  { value: '-metacritic', label: 'Critic score' },
]

const SortSelector = ({ sortOrder, onSelectSortOrder }: Props) => (
  <label className="select">
    <span>Order by</span>
    <select value={sortOrder} onChange={(e) => onSelectSortOrder(e.target.value as SortOrder)}>
      {ORDERS.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  </label>
)

export default SortSelector
