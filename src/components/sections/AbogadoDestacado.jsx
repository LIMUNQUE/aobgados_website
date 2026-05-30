import { Award, ArrowRight } from 'lucide-react';
import { LOGROS } from '../../data/logros';
import './AbogadoDestacado.css';

export default function AbogadoDestacado() {
  return (
    <section className="destacado">
      <div className="destacado__accent" aria-hidden="true" />
      <div className="container">
        <div className="destacado__grid">

          {/* Left */}
          <div className="destacado__left">
            <p className="section-label" style={{ color: 'var(--gold)' }}>Profesional Destacado</p>
            <div className="divider-gold" />

            <div className="destacado__avatar-wrap">
              <div className="destacado__avatar">
                <span>CA</span>
              </div>
              <div className="destacado__badge">
                <Award size={14} />
                Perfil Verificado
              </div>
            </div>

            <h2 className="destacado__name">Dr. Carlos Andrade Morales</h2>
            <p className="destacado__area">Derecho Público · Derecho Constitucional</p>
            <p className="destacado__ciudad">Quito, Pichincha · Ecuador</p>
          </div>

          {/* Right */}
          <div className="destacado__right">
            <p className="destacado__bio">
              Abogado ecuatoriano con amplia trayectoria en Derecho Público, reconocido por su
              participación en litigios y asesorías de alto nivel para el Estado ecuatoriano,
              organismos internacionales y el sector privado.
            </p>

            <ul className="destacado__logros">
              {LOGROS.map(({ icon: Icon, text }) => (
                <li key={text} className="destacado__logro">
                  <span className="destacado__logro-icon">
                    <Icon size={16} strokeWidth={1.5} />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <div className="destacado__actions">
              <button className="btn-primary">
                Ver Perfil Completo <ArrowRight size={16} />
              </button>
              <button className="btn-outline">
                Contactar
              </button>
            </div>

            <p className="destacado__disclaimer">
              * La verificación de credenciales no garantiza la calidad de los servicios prestados.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
