import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const MotionLink = motion.create(Link)

/**
 * Consistent button system.
 * variant: primary (amber) | secondary (navy) | outline | outline-light | whatsapp
 * Renders a router <Link> for `to`, an <a> for `href`, otherwise a <button>.
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    to,
    href,
    external = false,
    icon: Icon,
    iconRight: IconRight,
    full = false,
    className = '',
    children,
    ...rest
  },
  ref,
) {
  const classes = `btn btn--${variant} btn--${size}${full ? ' btn--full' : ''} ${className}`.trim()
  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.98 }, transition: { duration: 0.18 } }
  const content = (
    <>
      {Icon && <Icon size={18} strokeWidth={2} aria-hidden="true" />}
      <span>{children}</span>
      {IconRight && <IconRight size={18} strokeWidth={2} aria-hidden="true" className="btn__arrow" />}
    </>
  )

  if (to) {
    return (
      <MotionLink ref={ref} to={to} className={classes} {...motionProps} {...rest}>
        {content}
      </MotionLink>
    )
  }
  if (href) {
    const extra = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <motion.a ref={ref} href={href} className={classes} {...extra} {...motionProps} {...rest}>
        {content}
      </motion.a>
    )
  }
  return (
    <motion.button ref={ref} type="button" className={classes} {...motionProps} {...rest}>
      {content}
    </motion.button>
  )
})

export default Button
