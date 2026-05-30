import { useState } from 'react';
import { Search, MapPin, Star, CheckCircle, ChevronRight } from 'lucide-react';
import { useAbogados } from '../../hooks/useAbogados';
import { PROVINCIAS } from '../../data/constants';
import SectionHeader from '../ui/SectionHeader';
import './Directorio.css';

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      <Star size={13} fill="currentColor" />
      <span>{rating.toFixed(1)}</span>
    </div>
  );
}

export default function Directorio() {
  const { abogados, loading } = useAbogados();
  const [query, setQuery] = useState('');
  const [provincia, setProvincia] = useState('Todas');

  const filtered = abogados.filter((a) => {
    const matchQ = !query || a.nombre.toLowerCase().includes(query.toLowerCase()) ||
                   a.especialidad.toLowerCase().includes(query.toLowerCase());
    const matchP = provincia === 'Todas' || a.provincia === provincia;
    return matchQ && matchP;
  });

  return (
    <section className="directorio" id="directorio">
      <div className="container">
        <SectionHeader 
          label="Directorio" 
          title="Profesionales del Derecho en Ecuador" 
          subtitle="Listado de profesionales ordenado por calificación. Todos han sido verificados en el CENESCYT y el Consejo de la Judicatura." 
        />

        {/* Filters */}
        <div className="directorio__filters">
          <div className="directorio__search-wrap">
            <Search size={16} className="directorio__search-icon" />
            <input
              type="text"
              placeholder="Buscar por nombre o especialidad…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="directorio__search"
            />
          </div>
          <div className="directorio__tabs">
            {PROVINCIAS.map((p) => (
              <button
                key={p}
                className={`directorio__tab ${provincia === p ? 'directorio__tab--active' : ''}`}
                onClick={() => setProvincia(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Count */}
        <p className="directorio__count">
          Mostrando <strong>{filtered.length}</strong> profesionales {loading && '(cargando...)'}
        </p>

        {/* Cards */}
        <div className="directorio__grid">
          {filtered.map((a) => (
            <div key={a.id} className={`abogado-card ${a.destacado ? 'abogado-card--destacado' : ''}`}>
              {a.destacado && (
                <div className="abogado-card__badge">Destacado</div>
              )}
              <div className="abogado-card__top">
                <div className="abogado-card__avatar" style={{ background: a.color }}>
                  {a.iniciales}
                </div>
                <div className="abogado-card__meta">
                  <div className="abogado-card__name">
                    {a.nombre}
                    {a.verificado && (
                      <CheckCircle size={15} className="abogado-card__verified" />
                    )}
                  </div>
                  <div className="abogado-card__esp">{a.especialidad}</div>
                  <div className="abogado-card__location">
                    <MapPin size={12} />
                    {a.ciudad}, {a.provincia}
                  </div>
                </div>
              </div>

              <p className="abogado-card__bio">{a.bio}</p>

              <div className="abogado-card__footer">
                <div className="abogado-card__stats">
                  <StarRating rating={a.rating} />
                  <span className="abogado-card__casos">{a.casos} casos</span>
                </div>
                <button className="abogado-card__btn">
                  Ver Perfil <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="directorio__disclaimer">
          <p>
            * El listado de profesionales no constituye recomendación ni garantía de servicios.
            Cada abogado es responsable de su práctica profesional.
          </p>
        </div>
      </div>
    </section>
  );
}
