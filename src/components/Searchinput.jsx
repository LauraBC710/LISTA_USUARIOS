import { useEffect, useState } from 'react'

export default function SearchInput({ onSearch }) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(query)
    }, 500)

    return () => clearTimeout(timeout)
  }, [query, onSearch])

  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Buscar usuario..."
      className="w-full p-3 border-2 border-yellow-500 rounded-lg shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 bg-neutral-900 text-gray-100 placeholder-yellow-600"
      type="text"
    />
  )
}
