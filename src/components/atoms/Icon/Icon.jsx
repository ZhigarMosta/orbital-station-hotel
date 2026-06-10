import './Icon.css'

/**
 * Atom: FontAwesome icon wrapper.
 * Decorative by default (aria-hidden). Pass `label` for an accessible icon.
 */
export default function Icon({ name, prefix = 'fa-solid', className = '', label }) {
  const classes = `${prefix} ${name}${className ? ` ${className}` : ''}`
  const a11y = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': 'true' }
  return <i className={classes} {...a11y} />
}
