import { useEffect } from 'react'
import Icon from '../../atoms/Icon/Icon'
import Button from '../../atoms/Button/Button'
import { CATEGORY_LABELS } from '../../../data/catalogData'
import './Modal.css'

export default function Modal({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!item) return null

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={item.name}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Закрыть">
          <Icon name="fa-xmark" />
        </button>

        <div className="modal__header" style={{ '--accent': item.color }}>
          <div className="modal__icon">
            <Icon name={item.icon} />
          </div>
          <div>
            <span className="modal__category">{CATEGORY_LABELS[item.category]}</span>
            <h2 className="modal__title">{item.name}</h2>
            <p className="modal__price">{item.price}</p>
          </div>
        </div>

        <div className="modal__body">
          <p className="modal__desc">{item.fullDesc}</p>

          <div className="modal__meta">
            {item.area && (
              <div className="modal__meta-item">
                <Icon name="fa-maximize" />
                <span>{item.area}</span>
              </div>
            )}
            {item.duration && (
              <div className="modal__meta-item">
                <Icon name="fa-clock" />
                <span>{item.duration}</span>
              </div>
            )}
            {item.capacity && (
              <div className="modal__meta-item">
                <Icon name="fa-user-group" />
                <span>{item.capacity}</span>
              </div>
            )}
          </div>

          <div className="modal__features">
            <h3 className="modal__features-title">Включено</h3>
            <ul className="modal__features-list">
              {item.features.map((f) => (
                <li key={f}>
                  <Icon name="fa-check" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <Button variant="primary" className="modal__cta" icon="fa-rocket">
            Забронировать
          </Button>
        </div>
      </div>
    </div>
  )
}
