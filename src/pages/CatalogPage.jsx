import { useState, useCallback } from 'react'
import { catalogItems, CATEGORIES } from '../data/catalogData'
import Modal from '../components/Modal'
import './CatalogPage.css'

function CatalogCard({ item, onOpen }) {
  return (
    <article
      className="catalog-card"
      style={{ '--card-accent': item.color }}
      onClick={() => onOpen(item)}
      role="button"
      tabIndex={0}
      aria-label={`Открыть подробности: ${item.name}`}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onOpen(item) }}
    >
      <div className="catalog-card__icon-wrap">
        <div className="catalog-card__icon">
          <i className={`fa-solid ${item.icon}`} aria-hidden="true"></i>
        </div>
        {item.badge && (
          <span className="catalog-card__badge">{item.badge}</span>
        )}
      </div>

      <div className="catalog-card__body">
        <span className="catalog-card__category">
          {item.category === 'cabin' && 'Каюта'}
          {item.category === 'module' && 'Модуль'}
          {item.category === 'route' && 'Маршрут'}
          {item.category === 'tariff' && 'Тариф'}
        </span>
        <h2 className="catalog-card__title">{item.name}</h2>
        <p className="catalog-card__desc">{item.shortDesc}</p>

        <ul className="catalog-card__features">
          {item.features.slice(0, 3).map((f, i) => (
            <li key={i}>
              <i className="fa-solid fa-check" aria-hidden="true"></i>
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="catalog-card__footer">
        <span className="catalog-card__price">{item.price}</span>
        <span className="catalog-card__cta">
          Подробнее <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </span>
      </div>
    </article>
  )
}

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedItem, setSelectedItem] = useState(null)

  const filtered = activeCategory === 'all'
    ? catalogItems
    : catalogItems.filter(item => item.category === activeCategory)

  const handleOpen = useCallback((item) => setSelectedItem(item), [])
  const handleClose = useCallback(() => setSelectedItem(null), [])

  return (
    <>
      <section className="catalog-hero">
        <div className="stars-bg" aria-hidden="true"></div>
        <div className="container catalog-hero__content">
          <h1 className="catalog-hero__title">Каталог</h1>
          <p className="catalog-hero__desc">
            Каюты, модули, маршруты и тарифы Orbital Station Hotel
          </p>
        </div>
      </section>

      <section className="section catalog-section">
        <div className="container">
          {/* Filter */}
          <div className="catalog-filter" role="group" aria-label="Фильтр по категориям">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                className={`catalog-filter__btn${activeCategory === cat.id ? ' catalog-filter__btn--active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
                data-category={cat.id}
                aria-pressed={activeCategory === cat.id}
              >
                {cat.label}
                <span className="catalog-filter__count">
                  {cat.id === 'all'
                    ? catalogItems.length
                    : catalogItems.filter(i => i.category === cat.id).length}
                </span>
              </button>
            ))}
          </div>

          {/* Results info */}
          <p className="catalog-count" aria-live="polite">
            Показано: <strong>{filtered.length}</strong> {filtered.length === 1 ? 'объект' : filtered.length < 5 ? 'объекта' : 'объектов'}
          </p>

          {/* Grid */}
          <div className="catalog-grid">
            {filtered.map(item => (
              <CatalogCard key={item.id} item={item} onOpen={handleOpen} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="catalog-empty">
              <i className="fa-solid fa-satellite-dish" aria-hidden="true"></i>
              <p>Ничего не найдено</p>
            </div>
          )}
        </div>
      </section>

      {selectedItem && (
        <Modal item={selectedItem} onClose={handleClose} />
      )}
    </>
  )
}
