import { NavLink, Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Permite volver a las secciones ancla de la landing desde cualquier ruta.
  const anchorHref = (hash) => (isHome ? hash : `/${hash}`);

  return (
    <header className="site-header">
      <Link to="/" className="logo-brand">
        <span className="logo">AIE Creations</span>
      </Link>

      <nav className="site-nav" aria-label="Navegación principal">
        <a href={anchorHref('#sobre-mi')}>Sobre mí</a>
        <a href={anchorHref('#habilidades')}>Habilidades</a>
        <a href={anchorHref('#personal')}>Espacio Creativo</a>
        <NavLink
          to="/aie-creations"
          className={({ isActive }) => (isActive ? 'nav-active' : undefined)}
        >
          AIE Creations
        </NavLink>
        <a href={anchorHref('#contacto')}>Contacto</a>
        <a
          href="https://www.linkedin.com/in/mariu-lorenzo/"
          target="_blank"
          rel="noopener noreferrer"
          className="linkedin-link"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/MariuLorenzo"
          target="_blank"
          rel="noopener noreferrer"
          className="github-link"
        >
          GitHub
        </a>
      </nav>
    </header>
  );
}
