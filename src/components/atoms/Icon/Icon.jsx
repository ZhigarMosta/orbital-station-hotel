export default function Icon({ name, prefix = 'fa-solid', className = '', label }) {
  const classes = `${prefix} ${name}${className ? ` ${className}` : ''}`
  return <i className={classes} />
}
