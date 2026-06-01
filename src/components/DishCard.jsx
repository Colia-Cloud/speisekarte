export default function DishCard({ dish, onClick }) {
  return (
    <div
      className="dish-card"
      style={{ '--dish-color': dish.color }}
      onClick={onClick}
    >
      <span className="dish-emoji">{dish.emoji}</span>
      <div className="dish-name">{dish.name}</div>
      <div className="dish-meta">
        <span className="badge badge-time">{dish.cookTime}</span>
        <span className="badge">{dish.category}</span>
      </div>
      <div className="dish-note">{dish.note}</div>
    </div>
  )
}
