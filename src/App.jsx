import { useState } from 'react'
import UserSelect from './components/UserSelect'
import MenuScreen from './components/MenuScreen'
import OrdersScreen from './components/OrdersScreen'

export default function App() {
  const [user, setUser] = useState(() => localStorage.getItem('speisekarte_user') || '')
  const [tab, setTab] = useState('menu')

  if (!user) {
    return (
      <UserSelect
        onSelect={(name) => {
          localStorage.setItem('speisekarte_user', name)
          setUser(name)
        }}
      />
    )
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🍜 Speisekarte</h1>
        <button
          className="user-chip"
          onClick={() => {
            localStorage.removeItem('speisekarte_user')
            setUser('')
          }}
          title="Nutzer wechseln"
        >
          {user}
        </button>
      </header>

      <main className="app-content">
        {tab === 'menu'
          ? <MenuScreen currentUser={user} />
          : <OrdersScreen currentUser={user} />
        }
      </main>

      <nav className="tab-bar">
        <button
          className={`tab-btn ${tab === 'menu' ? 'active' : ''}`}
          onClick={() => setTab('menu')}
        >
          <span>🍽️</span>
          <span>Karte</span>
        </button>
        <button
          className={`tab-btn ${tab === 'orders' ? 'active' : ''}`}
          onClick={() => setTab('orders')}
        >
          <span>🛎️</span>
          <span>Bestellungen</span>
        </button>
      </nav>
    </div>
  )
}
