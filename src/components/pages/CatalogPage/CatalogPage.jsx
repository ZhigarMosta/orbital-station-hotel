import { useState, useCallback } from 'react'
import CatalogLayout from '../../templates/CatalogLayout/CatalogLayout'
import CatalogFilter from '../../molecules/CatalogFilter/CatalogFilter'
import CatalogGrid from '../../organisms/CatalogGrid/CatalogGrid'
import Modal from '../../organisms/Modal/Modal'
import { catalogItems, CATEGORIES } from '../../../data/catalogData'
import './CatalogPage.css'

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedItem, setSelectedItem] = useState(null)

  const filtered = activeCategory === 'all'
    ? catalogItems
    : catalogItems.filter(item => item.category === activeCategory)

  const handleOpen = useCallback((item) => setSelectedItem(item), [])
  const handleClose = useCallback(() => setSelectedItem(null), [])

  return (
    <CatalogLayout>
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
          <CatalogFilter
            categories={CATEGORIES}
            items={catalogItems}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
          />

          <p className="catalog-count" aria-live="polite">
            Показано: <strong>{filtered.length}</strong> {filtered.length === 1 ? 'объект' : filtered.length < 5 ? 'объекта' : 'объектов'}
          </p>

          <CatalogGrid items={filtered} onOpen={handleOpen} />
        </div>
      </section>

      {selectedItem && (
        <Modal item={selectedItem} onClose={handleClose} />
      )}
    </CatalogLayout>
  )
}
