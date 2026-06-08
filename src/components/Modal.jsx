import { useEffect } from 'react'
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
          <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>

        <div className="modal__header" style={{ '--accent': item.color }}>
          <div className="modal__icon">
            <i className={`fa-solid ${item.icon}`} aria-hidden="true"></i>
          </div>
          <div>
            <span className="modal__category">
              {item.category === 'cabin' && 'Каюта'}
              {item.category === 'module' && 'Модуль'}
              {item.category === 'route' && 'Маршрут'}
              {item.category === 'tariff' && 'Тариф'}
            </span>
            <h2 className="modal__title">{item.name}</h2>
            <p className="modal__price">{item.price}</p>
          </div>
        </div>

        <div className="modal__body">
          <p className="modal__desc">{item.fullDesc}</p>

          <div className="modal__meta">
            {item.area && (
              <div className="modal__meta-item">
                <i className="fa-solid fa-maximize" aria-hidden="true"></i>
                <span>{item.area}</span>
              </div>
            )}
            {item.duration && (
              <div className="modal__meta-item">
                <i className="fa-solid fa-clock" aria-hidden="true"></i>
                <span>{item.duration}</span>
              </div>
            )}
            {item.capacity && (
              <div className="modal__meta-item">
                <i className="fa-solid fa-user-group" aria-hidden="true"></i>
                <span>{item.capacity}</span>
              </div>
            )}
          </div>

          <div className="modal__features">
            <h3 className="modal__features-title">Включено</h3>
            <ul className="modal__features-list">
              {item.features.map((f, i) => (
                <li key={i}>
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <button className="btn btn-primary modal__cta">
            <i className="fa-solid fa-rocket" aria-hidden="true"></i>
            Забронировать
          </button>
        </div>
      </div>
    </div>
  )
}
