import Icon from '../../atoms/Icon/Icon'
import CatalogCard from '../CatalogCard/CatalogCard'
import './CatalogGrid.css'

/**
 * Organism: grid of catalog cards with an empty-state fallback.
 */
export default function CatalogGrid({ items, onOpen }) {
  if (items.length === 0) {
    return (
      <div className="catalog-empty">
        <Icon name="fa-satellite-dish" />
        <p>Ничего не найдено</p>
      </div>
    )
  }

  return (
    <div className="catalog-grid">
      {items.map((item) => (
        <CatalogCard key={item.id} item={item} onOpen={onOpen} />
      ))}
    </div>
  )
}
