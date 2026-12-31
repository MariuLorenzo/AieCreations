function typeSlug(type) {
  return type
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-');
}

function typeIcon(type) {
  switch (type) {
    case 'Web desplegada':
      return '🌐';
    case 'Repositorio':
      return '💻';
    case 'Prototipo UX':
      return '🎨';
    default:
      return '✨';
  }
}

export default function ProjectCard({ item, skillMap }) {
  const isLogoFallback =
    item.thumbnail && item.thumbnail.includes('aie-logo');

  return (
    <article className="creation-card">
      <div className="creation-media">
        {item.thumbnail ? (
          <img
            src={item.thumbnail}
            alt={item.thumbnailAlt || item.title}
            className={isLogoFallback ? 'is-logo' : undefined}
            loading="lazy"
          />
        ) : (
          <div className="media-placeholder">
            <span className="placeholder-icon" aria-hidden="true">
              {typeIcon(item.type)}
            </span>
            <p className="placeholder-title">{item.type}</p>
            <p className="placeholder-hint">
              Sumá una miniatura optimizada en{' '}
              <code>public/thumbnails/</code> para mostrar la vista previa.
            </p>
          </div>
        )}
      </div>

      <div className="creation-body">
        <div className="creation-top-row">
          <span className={`type-badge type-${typeSlug(item.type)}`}>
            {typeIcon(item.type)} {item.type}
          </span>
          {item.subtitle && (
            <span className="creation-subtitle">{item.subtitle}</span>
          )}
        </div>

        <h3 className="creation-title">{item.title}</h3>
        <p className="creation-description">{item.description}</p>

        <div className="area-tags">
          {item.areas.map((areaId) => {
            const skill = skillMap.get(areaId);
            return skill ? (
              <span key={areaId} className="area-tag">
                {skill.icon} {skill.title}
              </span>
            ) : null;
          })}
        </div>

        {item.links && item.links.length > 0 && (
          <div className="creation-actions">
            {item.links.map((link, idx) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn ${idx === 0 ? 'accent' : 'secondary'}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
