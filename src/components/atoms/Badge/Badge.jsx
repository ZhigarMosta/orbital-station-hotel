import './Badge.css'

/**
 * Atom: small label/badge.
 * The concrete look is driven by the `className` from the host context
 * (e.g. "catalog-card__badge") to keep the existing design intact.
 */
export default function Badge({ className = '', children }) {
  return <span className={className}>{children}</span>
}
