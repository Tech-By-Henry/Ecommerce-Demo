import { Link } from 'react-router-dom'
import { getButtonClasses } from '../../utils/buttonStyles'

function Button({
  children,
  to,
  variant,
  size,
  fullWidth,
  className,
  disabled,
  ...props
}) {
  const classes = getButtonClasses({
    variant,
    size,
    fullWidth,
    className,
    disabled,
  })

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  )
}

export default Button
