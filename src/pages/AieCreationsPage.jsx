import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SKILLS } from '../data/skills';
import {
  CREATIONS,
  CREATION_TYPES,
  VIDEO_AUTHORSHIP_NOTE,
} from '../data/creations';
import FilterBar from '../components/FilterBar';
import VideoCard from '../components/VideoCard';
import ProjectCard from '../components/ProjectCard';

export default function AieCreationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedArea = searchParams.get('area') || 'all';
  const selectedType = searchParams.get('tipo') || 'all';

  const skillMap = useMemo(
    () => new Map(SKILLS.map((skill) => [skill.id, skill])),
    []
  );

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredCreations = useMemo(() => {
    return CREATIONS.filter((item) => {
      const matchesType =
        selectedType === 'all' || item.type === selectedType;
      const matchesArea =
        selectedArea === 'all' || item.areas.includes(selectedArea);
      return matchesType && matchesArea;
    });
  }, [selectedArea, selectedType]);

  return (
    <main>
      <section className="creations-hero">
        <span className="badge">✨ Laboratorio Creativo &amp; IA</span>
        <h1>AIE Creations</h1>
        <p>
          Galería viva de proyectos, prototipos en Figma, páginas web
          desplegadas y producciones audiovisuales creadas en mis cursos de
          Inteligencia Artificial. Podés explorar por tipo de despliegue o
          filtrar según las 8 áreas de mi perfil.
        </p>
        <div className="creations-authorship-banner">
          🎬 <strong>Nota sobre los videos:</strong> {VIDEO_AUTHORSHIP_NOTE}
        </div>
        <Link to="/" className="btn secondary">
          ← Volver al inicio
        </Link>
      </section>

      <section className="filter-section">
        <FilterBar
          skills={SKILLS}
          types={CREATION_TYPES}
          selectedArea={selectedArea}
          selectedType={selectedType}
          onSelectArea={(val) => updateFilter('area', val)}
          onSelectType={(val) => updateFilter('tipo', val)}
          onReset={resetFilters}
          totalCount={CREATIONS.length}
          visibleCount={filteredCreations.length}
        />
      </section>

      <section className="creations-grid-section">
        {filteredCreations.length === 0 ? (
          <div className="empty-state">
            <p>
              Todavía no hay creaciones cargadas que coincidan con esa
              combinación de filtros.
            </p>
            <button
              type="button"
              className="btn secondary"
              onClick={resetFilters}
            >
              Ver todas las creaciones
            </button>
          </div>
        ) : (
          <div className="creations-grid">
            {filteredCreations.map((item) =>
              item.type === 'Video' ? (
                <VideoCard key={item.id} item={item} skillMap={skillMap} />
              ) : (
                <ProjectCard key={item.id} item={item} skillMap={skillMap} />
              )
            )}
          </div>
        )}
      </section>
    </main>
  );
}
