import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, text, align = 'center', light = false, as: Tag = 'h2', id }) {
  return (
    <Reveal className={`section-heading section-heading--${align}${light ? ' section-heading--light' : ''}`}>
      <Tag id={id} className="section-heading__title">{title}</Tag>
      {text && <p className="section-heading__text">{text}</p>}
    </Reveal>
  )
}
