import { Link } from 'react-router-dom';
import { SKILLS } from '../data/skills';
import ContactForm from '../components/ContactForm';

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section" id="inicio">
        <div className="hero-container">
          <div className="hero-text-content">
            <div className="hero-badge-container">
              <span className="badge">
                ✨ Desarrollo, Diseño &amp; Mirada Humana
              </span>
            </div>

            <h1 className="hero-title">Mariela Lorenzo</h1>

            <h2 className="hero-subtitle">
              Versatilidad, creatividad &amp; tecnología con sentido.
            </h2>

            <p className="hero-description">
              Creo soluciones digitales con propósito.
              <br />
              Combino la lógica del software y el diseño UX/UI con una sólida
              formación interdisciplinaria y una comprensión profunda de las
              personas para conectar ideas con realidades.
            </p>

            <div className="content-buttons hero-buttons">
              <a href="#contacto" className="btn primary">
                Hablemos
              </a>
              <Link to="/aie-creations" className="btn accent">
                Ver AIE Creations
              </Link>
              <a href="#habilidades" className="btn secondary">
                Ver más
              </a>
            </div>
          </div>

          <div className="about-logo-wrapper">
            <img
              src="/img/aie-logo.webp"
              alt="AIE Creations Logo"
              className="about-logo-img"
            />
          </div>
        </div>
      </section>

      {/* Sobre Mí */}
      <section id="sobre-mi" className="about">
        <div className="about-container">
          <div className="hero-visual-content">
            <div className="hero-image-container">
              <img
                src="/img/portrait.webp"
                alt="Mariela Lorenzo | Retrato Artístico"
                className="hero-avatar"
                loading="lazy"
              />
            </div>
          </div>

          <div className="about-content">
            <h2>Sobre Mí</h2>
            <p>
              Soy un ser en constante cambio. No creo en los moldes rígidos. Mi
              recorrido profesional une universos que habitualmente van por
              separado.
              <br />
              Entiendo la tecnología como un medio para crear realidad,
              transformar y generar impacto.
              <br />
              Así como los patrones mentales estructuran nuestra experiencia
              como seres humanos, la estructura de la programación, &ldquo;el
              código&rdquo; y el diseño, dan forma a las experiencias digitales.
              <br />
              Mi valor radica en poseer una mirada holística que se suma a una
              creatividad innata.
              <br />
              Desarrollo interfaces, diseño soluciones digitales significativas,
              accesibles, centradas en los usuarios, respaldadas por una sólida
              trayectoria en comunicación, educación, coaching y gestión de
              proyectos.
              <br />
              Indago, aprendo con rapidez, conecto los puntos para resolver
              problemas complejos, con empatía y rigor estratégico.
            </p>
          </div>
        </div>
      </section>

      {/* Habilidades */}
      <section id="habilidades" className="skills">
        <h2>Habilidades &amp; Enfoque</h2>
        <div className="skills-grid">
          {SKILLS.map((skill) => (
            <div key={skill.id} className="skill-card">
              <h3>
                {skill.icon} {skill.title}
              </h3>
              <p>{skill.description}</p>
              <Link
                to={`/aie-creations?area=${skill.id}`}
                className="skill-card-link"
              >
                Ver creaciones en esta área →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Espacio Destacado -> AIE Creations */}
      <section className="creations-teaser">
        <div className="creations-teaser-card">
          <span className="badge">🎬 Videos, Webs Desplegadas &amp; Figma</span>
          <h2>Explorá AIE Creations</h2>
          <p>
            Reuní en una galería filtrable los proyectos de mis cursos de IA,
            mis páginas web desplegadas, prototipos UX en Figma y mis
            producciones audiovisuales (guión, producción y postproducción
            propias).
          </p>
          <Link to="/aie-creations" className="btn accent">
            Ir a AIE Creations →
          </Link>
        </div>
      </section>

      {/* Sección Personal (Arte y Letras) */}
      <section id="personal" className="personal-section">
        <h2>El Factor Artístico</h2>
        <p>
          Fuera de las pantallas, encuentro inspiración artística en el
          movimiento, la música, la literatura y la expresión creativa en todas
          sus formas.
          <br />
          En mi espacio personal, manifiesto mi creatividad a través del diseño
          libre, mediante el dibujo y la pintura, o bien, la caligrafía y
          escritura.
          <br />
          Exploro, experimento, me sumerjo en el acto de CREAR... lo que me
          permite crecer y nutrir mi perspectiva profesional con sensibilidad,
          además de sincronizar con nuevas ideas.
        </p>
      </section>

      {/* Contacto */}
      <section id="contacto" className="contact">
        <h2>Contacto</h2>
        <p>
          ¿Tenes una idea que necesita forma, un proyecto multidisciplinario o
          buscas sumar una perspectiva diferente y humana a tu equipo?
          <br />
          Escribime y charlemos.
          <br />
          Si queres colaborar, intercambiar ideas o simplemente saludar, me
          encantaría saber de vos!
          <br />
          Completá el formulario y responderé a la brevedad.
        </p>
        <ContactForm />
      </section>
    </main>
  );
}
