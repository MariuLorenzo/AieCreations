import { useState } from 'react';

export default function Footer() {
  // Preservamos la animación interactiva original de js/heart.js
  const [hearts, setHearts] = useState([true, true]);

  const toggleHeart = (index) => {
    setHearts((prev) =>
      prev.map((isBeating, i) => (i === index ? !isBeating : isBeating))
    );
  };

  const stoppedCount = hearts.filter((beating) => !beating).length;
  let statusText = 'Haz clic en los corazones para detener o revivir su latido';
  if (stoppedCount === hearts.length) {
    statusText = 'Los dos corazones están en pausa. Haz clic para revivirlos.';
  } else if (stoppedCount > 0) {
    statusText = 'Un corazón está en pausa. Haz clic para revivirlo.';
  }

  return (
    <footer className="site-footer">
      <div className="footer-wrapper">
        <button
          type="button"
          className="heart-container heart-left"
          onClick={() => toggleHeart(0)}
          title={
            hearts[0]
              ? 'Haz clic para detener este corazón'
              : 'Haz clic para revivir este corazón'
          }
          aria-label={
            hearts[0] ? 'Detener corazón izquierdo' : 'Revivir corazón izquierdo'
          }
        >
          <div className={`heart ${hearts[0] ? 'beating' : 'stopped'}`} />
        </button>

        <div className="footer-center-content">
          <p>
            &copy; 2026 AIE Creations by Mariü.
            <br />
            Diseño con propósito e identidad propia.
          </p>
          <a
            href="https://github.com/MariuLorenzo"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visita mi perfil de GitHub
          </a>
          <p className="footer-status" id="statusText">
            {statusText}
          </p>
        </div>

        <button
          type="button"
          className="heart-container heart-right"
          onClick={() => toggleHeart(1)}
          title={
            hearts[1]
              ? 'Haz clic para detener este corazón'
              : 'Haz clic para revivir este corazón'
          }
          aria-label={
            hearts[1] ? 'Detener corazón derecho' : 'Revivir corazón derecho'
          }
        >
          <div className={`heart ${hearts[1] ? 'beating' : 'stopped'}`} />
        </button>
      </div>
    </footer>
  );
}
