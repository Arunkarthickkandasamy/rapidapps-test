import { useMemo, useState } from 'react'
import { shoes as initial, allCategories } from './shoes.js'

function ShoeIcon({ color }) {
  return (
    <svg viewBox="0 0 64 32" width="120" height="60" aria-hidden="true">
      <path d="M4 26 L4 14 Q14 14 22 6 L30 6 Q34 16 48 18 Q60 20 60 26 Z" fill={color} />
      <rect x="2" y="26" width="60" height="4" rx="2" fill="#e5e7eb" />
    </svg>
  )
}

export default function App() {
  const [shoes, setShoes] = useState(initial)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const visible = useMemo(
    () =>
      shoes.filter(
        (s) =>
          (category === 'All' || s.category === category) &&
          s.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [shoes, query, category],
  )

  const changeStock = (id, delta) =>
    setShoes((list) => list.map((s) => (s.id === id ? { ...s, stock: Math.max(0, s.stock + delta) } : s)))

  const totalStock = shoes.reduce((sum, s) => sum + s.stock, 0)
  const outOfStock = shoes.filter((s) => s.stock === 0).length

  return (
    <div className="page">
      <header>
        <h1>Shoe Store Manager</h1>
        <div className="stats">
          <span>{shoes.length} products</span>
          <span>{totalStock} pairs in stock</span>
          <span>{outOfStock} out of stock</span>
        </div>
      </header>

      <div className="toolbar">
        <input placeholder="Search shoes..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          {allCategories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="grid">
        {visible.map((s) => (
          <div className="card" key={s.id}>
            <ShoeIcon color={s.color} />
            <h3>{s.name}</h3>
            <p className="meta">{s.brand} · {s.category}</p>
            <p className="price">₹{s.price.toLocaleString('en-IN')}</p>
            <div className="stock">
              <button onClick={() => changeStock(s.id, -1)}>-</button>
              <span className={s.stock === 0 ? 'out' : ''}>{s.stock === 0 ? 'Out of stock' : `${s.stock} in stock`}</span>
              <button onClick={() => changeStock(s.id, 1)}>+</button>
            </div>
          </div>
        ))}
      </div>
      {visible.length === 0 && <p className="empty">No shoes match your search.</p>}
    </div>
  )
}
