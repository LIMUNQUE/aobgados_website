import { Search, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import './Hero.css';

const AREAS = [
  'Todas las áreas',
  'Derecho Civil',
  'Derecho Penal',
  'Derecho Laboral',
  'Derecho de Familia',
  'Derecho Comercial',
  'Derecho Administrativo',
  'Derecho Constitucional',
  'Derecho Inmobiliario',
  'Derecho Migratorio',
  'Propiedad Intelectual',
  'Derecho Tributario',
];

export default function Hero() {
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('Todas las áreas');

  const handleSearch = (e) => {
    e.preventDefault();
    const dir = document.querySelector('#directorio');
    if (dir) dir.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="inicio">
      {/* Background pattern */}
      <div className="hero__bg-pattern" aria-hidden="true" />
      <div className="hero__overlay" aria-hidden="true" />

      {/* Decorative vertical text */}
      <span className="hero__vert-text" aria-hidden="true">IUSTITIA · VERITAS · LEX</span>

      <div className="hero__content container">
        {/* Eyebrow */}
        <p className="hero__eyebrow section-label">
          Directorio de Profesionales del Derecho
        </p>

        {/* Main heading */}
        <h1 className="hero__title">
          Encuentre al Abogado<br />
          <em>que Necesita</em>
        </h1>

        {/* Quote */}
        <blockquote className="hero__quote">
          <p>
            "La justicia sin conocimiento es impotente.<br />
            El conocimiento sin acceso es inútil."
          </p>
        </blockquote>

        {/* Search bar */}
        <form className="hero__search" onSubmit={handleSearch}>
          <div className="hero__search-inner">
            <div className="hero__search-field">
              <Search size={18} className="hero__search-icon" />
              <input
                type="text"
                placeholder="Buscar por nombre, ciudad o especialidad…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="hero__search-input"
              />
            </div>
            <select
              className="hero__search-select"
              value={area}
              onChange={(e) => setArea(e.target.value)}
            >
              {AREAS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
            <button type="submit" className="hero__search-btn btn-primary">
              Buscar
              <ArrowRight size={16} />
            </button>
          </div>
        </form>

        {/* Stats bar */}
        <div className="hero__stats">
          {[
            { value: '2,400+', label: 'Profesionales registrados' },
            { value: '24',     label: 'Provincias del Ecuador' },
            { value: '18+',    label: 'Áreas del derecho' },
            { value: '100%',   label: 'Credenciales verificadas' },
          ].map((stat) => (
            <div key={stat.label} className="hero__stat">
              <span className="hero__stat-value">{stat.value}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll-indicator" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
