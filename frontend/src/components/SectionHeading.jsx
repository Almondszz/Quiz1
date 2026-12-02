import Icon from './Icon'

function SectionHeading({ eyebrow, title, copy, link, linkLabel }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
      {link && (
        <a className="text-link" href={link}>
          {linkLabel} <Icon name="arrow" />
        </a>
      )}
    </div>
  )
}

export default SectionHeading
