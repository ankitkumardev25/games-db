import { useState } from 'react'

interface Props {
  onSearch: (text: string) => void
}

const SearchInput = ({ onSearch }: Props) => {
  const [text, setText] = useState('')
  return (
    <form
      className="search"
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        onSearch(text)
      }}
    >
      <span className="search-icon" aria-hidden>🔍</span>
      <input
        type="search"
        placeholder="Search games or studios…"
        aria-label="Search games"
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          onSearch(e.target.value)
        }}
      />
    </form>
  )
}

export default SearchInput
