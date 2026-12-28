function toList(paragraphs) {
  if (!paragraphs) return []
  return (Array.isArray(paragraphs) ? paragraphs : [paragraphs]).filter(
    (p) => typeof p === 'string' && p.trim() !== '',
  )
}

export default function TextPlaceholder({ paragraphs = [], lines = 4, label = 'TEXT' }) {
  const list = toList(paragraphs)

  if (list.length > 0) {
    return (
      <div className="text-block">
        {list.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
      </div>
    )
  }

  return (
    <div className="text-placeholder" role="note" aria-label={label}>
      <span className="text-placeholder__tag">{label}</span>
      <span className="text-placeholder__lines" aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => (
          <i key={i} className="text-placeholder__line" />
        ))}
      </span>
    </div>
  )
}

export function HeadingPlaceholder({ text = '', label = 'HEADING', as: Tag = 'h3' }) {
  if (typeof text === 'string' && text.trim() !== '') {
    return <Tag className="text-heading">{text}</Tag>
  }

  return (
    <div className="heading-placeholder" role="note" aria-label={label}>
      <span className="heading-placeholder__tag">{label}</span>
    </div>
  )
}
