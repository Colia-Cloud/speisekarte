import { useState } from 'react'
import { supabase } from '../lib/supabase'

const STATUS = {
  ordered:   { label: '📋 Bestellt',   next: 'cooking',   cls: 'status-ordered' },
  cooking:   { label: '👨‍🍳 Am Kochen', next: 'ready',     cls: 'status-cooking' },
  ready:     { label: '✅ Fertig',      next: null,        cls: 'status-ready' },
  cancelled: { label: '❌ Abgesagt',    next: null,        cls: 'status-cancelled' },
}

function ConfirmDialog({ text, onConfirm, onCancel }) {
  return (
    <div className="confirm-overlay">
      <div className="confirm-box">
        <div className="confirm-text">{text}</div>
        <div className="confirm-btns">
          <button className="btn-secondary" onClick={onCancel}>Nein</button>
          <button className="btn-primary" onClick={onConfirm}>Ja</button>
        </div>
      </div>
    </div>
  )
}

export default function OrderCard({ order, isMine }) {
  const [showConfirm, setShowConfirm] = useState(false)
  const cfg = STATUS[order.status] ?? STATUS.ordered

  const formatTime = (iso) =>
    new Date(iso).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })

  const advanceStatus = async () => {
    if (cfg.next) {
      await supabase.from('orders').update({ status: cfg.next }).eq('id', order.id)
    }
  }

  const cancelOrder = async () => {
    await supabase.from('orders').update({ status: 'cancelled' }).eq('id', order.id)
    setShowConfirm(false)
  }

  const canCancel = order.status !== 'ready' && order.status !== 'cancelled'

  return (
    <>
      {showConfirm && (
        <ConfirmDialog
          text="Bestellung absagen?"
          onConfirm={cancelOrder}
          onCancel={() => setShowConfirm(false)}
        />
      )}

      <div className={`order-card ${isMine ? 'mine' : ''} ${order.status === 'cancelled' ? 'cancelled' : ''}`}>
        <div className="order-header">
          <span className="order-emoji">{order.dish_emoji}</span>
          <div className="order-info">
            <div className="order-dish-name">{order.dish_name}</div>
            <div className="order-by">von {order.ordered_by}</div>
            {order.desired_time && (
              <div className="order-time">🕐 {order.desired_time} Uhr</div>
            )}
          </div>
          <div className="order-created">{formatTime(order.created_at)}</div>
        </div>

        {order.message && (
          <div className="order-message">💬 {order.message}</div>
        )}

        <div className="order-footer">
          <button
            className={`status-badge ${cfg.cls}`}
            onClick={advanceStatus}
            disabled={!cfg.next}
            title={cfg.next ? 'Tippen zum Weiterschalten' : ''}
          >
            {cfg.label}
            {cfg.next && ' →'}
          </button>
          {canCancel && (
            <button
              className="cancel-btn"
              onClick={() => setShowConfirm(true)}
              title="Absagen"
            >
              ✕
            </button>
          )}
        </div>
      </div>
    </>
  )
}
