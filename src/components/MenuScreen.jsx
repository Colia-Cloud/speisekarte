import { useState } from 'react'
import { DISHES, CATEGORIES } from '../data/dishes'
import DishCard from './DishCard'
import OrderModal from './OrderModal'

export default function MenuScreen({ currentUser }) {
  const [category, setCategory] = useState('Alle')
  const [selectedDish, setSelectedDish] = useState(null)

  const filtered = category === 'Alle'
    ? DISHES
    : DISHES.filter((d) => d.category === category)

  return (
    <div>
      <div className="category-filter">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`cat-btn ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="dish-grid">
        {filtered.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            onClick={() => setSelectedDish(dish)}
          />
        ))}
      </div>

      {selectedDish && (
        <OrderModal
          dish={selectedDish}
          currentUser={currentUser}
          onClose={() => setSelectedDish(null)}
        />
      )}
    </div>
  )
}
