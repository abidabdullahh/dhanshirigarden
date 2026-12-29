export default function ServiceCard({ href, image, imageAlt = '', title, line, onNavigate }) {
  const handleClick = (e) => {
    if (onNavigate && href && href.startsWith('/')) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <a href={href} onClick={handleClick} className="dg-card-link">
      <div className="dg-card-media">
        {image && (
          <img
            src={image}
            alt={imageAlt || title}
            width="800"
            height="600"
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className="dg-card-body">
        <h3>{title}</h3>
        <p className="dg-muted dg-sm">{line}</p>
      </div>
    </a>
  )
}
