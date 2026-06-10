import Icon from '../../atoms/Icon/Icon'
import Badge from '../../atoms/Badge/Badge'
import { CATEGORY_LABELS } from '../../../data/catalogData'
import './CatalogCard.css'

/**
 * Organism: a single catalog item card.
 * Clickable / keyboard-accessible; opens details via `onOpen`.
 */
export default function CatalogCard({ item, onOpen }) {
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
          <Icon name={item.icon} />
        </div>
        {item.badge && (
          <Badge className="catalog-card__badge">{item.badge}</Badge>
        )}
      </div>

      <div className="catalog-card__body">
        <span className="catalog-card__category">{CATEGORY_LABELS[item.category]}</span>
        <h2 className="catalog-card__title">{item.name}</h2>
        <p className="catalog-card__desc">{item.shortDesc}</p>

        <ul className="catalog-card__features">
          {item.features.slice(0, 3).map((f) => (
            <li key={f}>
              <Icon name="fa-check" />
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="catalog-card__footer">
        <span className="catalog-card__price">{item.price}</span>
        <span className="catalog-card__cta">
          Подробнее <Icon name="fa-arrow-right" />
        </span>
      </div>
    </article>
  )
}
