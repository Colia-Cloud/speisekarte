import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function OrderModal({ dish, currentUser, onClose }) {
  const [time, setTime] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleOrder = async () => {
    setLoading(true)
    setError('')
    const { error: err } = await supabase.from('orders').insert({
      dish_id:     dish.id,
      dish_name:   dish.name,
      dish_emoji:  dish.emoji,
      dish_color:  dish.color,
      ordered_by:  currentUser,
      desired_time: time.trim() || null,
      message:     message.trim() || null,
      status:      'ordered',
    })
    setLoading(false)
    if (err) {
      setError('Fehler beim Bestellen. Nochmal versuchen?')
    } else {
      onClose()
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-dish-header">
          <span className="modal-dish-emoji">{dish.emoji}</span>
          <div>
            <div className="modal-dish-name">{dish.name}</div>
            <div className="modal-dish-meta">{dish.cookTime} · {dish.category}</div>
            <div className="modal-dish-meta">{dish.note}</div>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Gewünschte Uhrzeit</label>
          <input
            className="form-input"
            type="text"
            placeholder="z.B. 18:30"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Nachricht (optional)</label>
          <textarea
            className="form-textarea"
            placeholder="z.B. bitte nicht zu scharf..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        {error && (
          <div style={{ color: '#e74c3c', fontSize: '14px', marginBottom: '8px' }}>
            {error}
          </div>
        )}

        <button
          className="btn-primary"
          onClick={handleOrder}
          disabled={loading}
        >
          {loading ? 'Wird bestellt...' : '🛎️ Jetzt bestellen'}
        </button>
        <button className="btn-secondary" onClick={onClose}>
          Abbrechen
        </button>
      </div>
    </div>
  )
}
