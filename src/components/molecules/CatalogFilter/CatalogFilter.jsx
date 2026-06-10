import './CatalogFilter.css'

export default function CatalogFilter({ categories, items, activeCategory, onSelect }) {
  const countFor = (categoryId) =>
    categoryId === 'all'
      ? items.length
      : items.filter((item) => item.category === categoryId).length

  return (
    <div className="catalog-filter">
      {categories.map((cat) => (
        <button
          key={cat.id}
          className={`catalog-filter__btn${activeCategory === cat.id ? ' catalog-filter__btn--active' : ''}`}
          onClick={() => onSelect(cat.id)}
          data-category={cat.id}
          aria-pressed={activeCategory === cat.id}
        >
          {cat.label}
          <span className="catalog-filter__count">{countFor(cat.id)}</span>
        </button>
      ))}
    </div>
  )
}
