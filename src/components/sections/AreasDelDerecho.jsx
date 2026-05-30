import { useState } from 'react';
import { AREAS } from '../../data/areas';
import SectionHeader from '../ui/SectionHeader';
import './AreasDelDerecho.css';

export default function AreasDelDerecho() {
  const [active, setActive] = useState(null);

  return (
    <section className="areas" id="areas">
      <div className="container">
        <SectionHeader 
          label="Especialidades"
          title="Explora las Áreas del Derecho"
          subtitle="Encuentra el profesional adecuado para tu caso específico. Cada área cuenta con abogados certificados y con trayectoria verificada."
        />

        <div className="areas__grid">
          {AREAS.map((area) => (
            <button
              key={area.name}
              className={`areas__card ${active === area.name ? 'areas__card--active' : ''}`}
              onClick={() => setActive(active === area.name ? null : area.name)}
            >
              <span className="areas__card-emoji" aria-hidden="true">{area.emoji}</span>
              <span className="areas__card-name">{area.name}</span>
              <span className="areas__card-sub">{area.sub}</span>
            </button>
          ))}
        </div>

        <div className="areas__disclaimer">
          * El listado de profesionales es informativo. Cada abogado es responsable de su práctica.
        </div>
      </div>
    </section>
  );
}
