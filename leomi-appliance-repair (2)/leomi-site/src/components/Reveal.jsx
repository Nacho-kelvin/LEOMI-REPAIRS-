import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/** Scroll-triggered fade and rise. Reduced-motion is handled globally by <MotionConfig>. */
export default function Reveal({ children, delay = 0, y = 28, x = 0, className = '', as = 'div', ...rest }) {
  const Tag = motion[as] || motion.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, delay, ease }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } }
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

export function Stagger({ children, className = '', as = 'div', ...rest }) {
  const Tag = motion[as] || motion.div
  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function StaggerItem({ children, className = '', as = 'div', ...rest }) {
  const Tag = motion[as] || motion.div
  return (
    <Tag className={className} variants={item} {...rest}>
      {children}
    </Tag>
  )
}
