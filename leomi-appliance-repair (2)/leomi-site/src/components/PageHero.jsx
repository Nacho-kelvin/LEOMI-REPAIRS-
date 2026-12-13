import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, Power, ShieldCheck, Snowflake, Wrench } from 'lucide-react'
import emblem from '../assets/images/leomi-emblem-480.webp'

const ease = [0.22, 1, 0.36, 1]

// Last words of the title get the royal-blue accent (two-tone headline, as on the home page).
function splitTitle(title) {
  if (typeof title !== 'string') return [title, '']
  const words = title.split(' ')
  const n = words.length >= 5 ? 2 : words.length >= 3 ? 1 : 0
  return [words.slice(0, words.length - n).join(' '), words.slice(words.length - n).join(' ')]
}

/** Shared premium hero for every inner page: pale disc, rotating gold orbits, floating details. */
export default function PageHero({ eyebrow, title, text, breadcrumbs = [], children, image, imageAlt = '', imagePosition = '50% 50%' }) {
  const [lead, accent] = splitTitle(title)
  return (
    <section className="page-hero">
      <div className="page-hero__disc" aria-hidden="true" />
      <div className="container page-hero__grid">
        <div className="page-hero__content">
          {breadcrumbs.length > 0 && (
            <motion.nav className="breadcrumbs" aria-label="Breadcrumb" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
              <ol>
                <li><Link to="/">Home</Link></li>
                {breadcrumbs.map((b, i) => (
                  <li key={b.label}>
                    <ChevronRight size={14} aria-hidden="true" />
                    {b.to && i < breadcrumbs.length - 1 ? <Link to={b.to}>{b.label}</Link> : <span aria-current="page">{b.label}</span>}
                  </li>
                ))}
              </ol>
            </motion.nav>
          )}
          {eyebrow && (
            <motion.p className="page-hero__eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05, ease }}>
              {eyebrow}
            </motion.p>
          )}
          <motion.h1 className="page-hero__title" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1, ease }}>
            {lead}{accent && <> <span className="page-hero__accent">{accent}</span></>}
          </motion.h1>
          {text && (
            <motion.p className="page-hero__text" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.18, ease }}>
              {text}
            </motion.p>
          )}
          {children && (
            <motion.div className="page-hero__actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.26, ease }}>
              {children}
            </motion.div>
          )}
        </div>

        <motion.div className="page-hero__stage" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2, ease }} aria-hidden={image ? undefined : 'true'}>
          <span className="orbit orbit--a" aria-hidden="true" />
          <span className="orbit orbit--b" aria-hidden="true" />
          {image ? (
            <div className="page-hero__media">
              <img src={image} alt={imageAlt} decoding="async" fetchpriority="high" style={{ objectPosition: imagePosition }} />
            </div>
          ) : (
            <div className="page-hero__emblem"><img src={emblem} alt="" width="480" height="369" /></div>
          )}
          <span className="float-tile float-tile--gold" aria-hidden="true"><Wrench size={24} /></span>
          <span className="float-tile float-tile--white" aria-hidden="true"><Snowflake size={22} /></span>
          <span className="float-tile float-tile--white2" aria-hidden="true"><ShieldCheck size={22} /></span>
          <span className="float-tile float-tile--power" aria-hidden="true"><Power size={22} /></span>
        </motion.div>
      </div>
    </section>
  )
}
