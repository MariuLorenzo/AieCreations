export default function FilterBar({
  skills,
  types,
  selectedArea,
  selectedType,
  onSelectArea,
  onSelectType,
  onReset,
  totalCount,
  visibleCount,
}) {
  const hasFilters = selectedArea !== 'all' || selectedType !== 'all';

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <span className="filter-label">Filtrar por tipo / despliegue</span>
        <div className="filter-pills" role="group" aria-label="Filtrar por tipo">
          <button
            type="button"
            className={`filter-pill${selectedType === 'all' ? ' active' : ''}`}
            onClick={() => onSelectType('all')}
          >
            Todos
          </button>
          {types.map((type) => (
            <button
              key={type}
              type="button"
              className={`filter-pill${selectedType === type ? ' active' : ''}`}
              onClick={() => onSelectType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <span className="filter-label">
          Filtrar por área (mis 8 habilidades)
        </span>
        <div className="filter-pills" role="group" aria-label="Filtrar por área">
          <button
            type="button"
            className={`filter-pill${selectedArea === 'all' ? ' active' : ''}`}
            onClick={() => onSelectArea('all')}
          >
            Todas las áreas
          </button>
          {skills.map((skill) => (
            <button
              key={skill.id}
              type="button"
              className={`filter-pill${selectedArea === skill.id ? ' active' : ''}`}
              onClick={() => onSelectArea(skill.id)}
            >
              {skill.icon} {skill.title}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-meta">
        <span>
          Mostrando <strong>{visibleCount}</strong> de <strong>{totalCount}</strong>{' '}
          creaciones
        </span>
        {hasFilters && (
          <button type="button" className="filter-reset" onClick={onReset}>
            Limpiar filtros
          </button>
        )}
      </div>
    </div>
  );
}
