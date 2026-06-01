import { useState } from 'react'

export default function UserSelect({ onSelect }) {
  const [name, setName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (trimmed) onSelect(trimmed)
  }

  return (
    <div className="user-select">
      <div className="user-select-box">
        <span className="user-select-emoji">🍜</span>
        <h1 className="user-select-title">Speisekarte</h1>
        <p className="user-select-sub">Wer bist du?</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              className="form-input"
              type="text"
              placeholder="Dein Name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              maxLength={20}
            />
          </div>
          <button
            type="submit"
            className="btn-primary"
            disabled={!name.trim()}
          >
            Los geht's →
          </button>
        </form>
      </div>
    </div>
  )
}
