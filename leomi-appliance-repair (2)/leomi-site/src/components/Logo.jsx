import { Link } from 'react-router-dom'
import logo240 from '../assets/images/leomi-emblem-240.webp'
import logo480 from '../assets/images/leomi-emblem-480.webp'
import logo960 from '../assets/images/leomi-emblem-960.webp'

/**
 * Appliance Repair shield logo (supplied artwork, navy background removed, never redrawn).
 * Its white and blue strokes need a dark ground: the header shows it on a Midnight Navy
 * plate, the footer places it directly on deep navy.
 * size: 'header' | 'footer'
 */
export default function Logo({ className = '', onClick, size = 'header' }) {
  return (
    <Link to="/" className={`logo logo--${size} ${className}`} onClick={onClick} aria-label="LEOMI Appliances home">
      <img
        src={logo480}
        srcSet={`${logo240} 240w, ${logo480} 480w, ${logo960} 960w`}
        sizes={size === 'footer' ? '190px' : '90px'}
        alt="LEOMI Appliances logo"
        width="480"
        height="369"
        decoding="async"
        {...(size === 'header' ? { fetchpriority: 'high' } : { loading: 'lazy' })}
      />
    </Link>
  )
}
