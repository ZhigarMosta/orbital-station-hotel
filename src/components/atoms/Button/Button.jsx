import { Link } from 'react-router-dom'
import Icon from '../Icon/Icon'
import './Button.css'

export default function Button({
  variant = 'primary',
  to,
  href,
  icon,
  iconPrefix,
  className = '',
  children,
  ...rest
}) {
  const classes = `btn btn-${variant}${className ? ` ${className}` : ''}`
  const content = (
    <>
      {icon && <Icon name={icon} prefix={iconPrefix} />}
      {children}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  )
}
