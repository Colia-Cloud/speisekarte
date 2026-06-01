import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import OrderCard from './OrderCard'

export default function OrdersScreen({ currentUser }) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchOrders = async () => {
    const { data } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50)
    if (data) setOrders(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchOrders()

    const channel = supabase
      .channel('orders-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        () => fetchOrders()
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  if (loading) {
    return <div className="loading">Lädt...</div>
  }

  if (orders.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-emoji">🍽️</span>
        <div className="empty-text">Noch keine Bestellungen</div>
        <div className="empty-sub">Wähle ein Gericht aus der Karte!</div>
      </div>
    )
  }

  return (
    <div className="orders-list">
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          isMine={order.ordered_by === currentUser}
        />
      ))}
    </div>
  )
}
