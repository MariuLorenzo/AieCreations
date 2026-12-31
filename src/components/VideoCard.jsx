import { useState } from 'react';
import { VIDEO_AUTHORSHIP_NOTE } from '../data/creations';

function typeSlug(type) {
  return type
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-');
}

export default function VideoCard({ item, skillMap }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const hasVideo = Boolean(item.youtubeId && item.youtubeId.trim());
  const thumbUrl = hasVideo
    ? `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`
    : '';

  return (
    <article className="creation-card">
      <div className="creation-media">
        {hasVideo ? (
          isPlaying ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0`}
              title={item.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="video-facade-btn"
              onClick={() => setIsPlaying(true)}
              aria-label={`Reproducir video: ${item.title}`}
            >
              <img src={thumbUrl} alt={`Miniatura de ${item.title}`} loading="lazy" />
              <span className="video-play-circle" aria-hidden="true">
                ▶
              </span>
            </button>
          )
        ) : (
          <div className="media-placeholder">
            <span className="placeholder-icon" aria-hidden="true">
              🎬
            </span>
            <p className="placeholder-title">Espacio listo para YouTube No listado</p>
            <p className="placeholder-hint">
              Cuando subas el video, pegá el ID en{' '}
              <code>src/data/creations.js</code>.
            </p>
          </div>
        )}
      </div>

      <div className="creation-body">
        <div className="creation-top-row">
          <span className={`type-badge type-${typeSlug(item.type)}`}>
            🎥 {item.type}
          </span>
          {item.subtitle && (
            <span className="creation-subtitle">{item.subtitle}</span>
          )}
        </div>

        <h3 className="creation-title">{item.title}</h3>
        <p className="creation-description">{item.description}</p>

        <p className="video-credit-pill">
          ✦ {item.credit || VIDEO_AUTHORSHIP_NOTE}
        </p>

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

        {hasVideo && (
          <div className="creation-actions">
            <a
              href={`https://youtu.be/${item.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn accent"
            >
              Ver en YouTube
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
