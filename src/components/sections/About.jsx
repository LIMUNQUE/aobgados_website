import { ShieldCheck, Users, Scale } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import './About.css';

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Verificación Rigurosa',
    desc: 'Verificamos la inclusión de cada profesional en el CENESCYT y el Consejo de la Judicatura antes de listarlo.',
  },
  {
    icon: Users,
    title: 'Espacio de Encuentro',
    desc: 'No somos una empresa de servicios legales. Somos un puente que conecta a quienes buscan asesoría con quienes la brindan.',
  },
  {
    icon: Scale,
    title: 'Transparencia Total',
    desc: 'No ocultamos, no filtramos, no favorecemos. Cada profesional se presenta tal cual es, con su historial y especialidades reales.',
  },
];

export default function About() {
  return (
    <section className="about" id="nosotros">
      <div className="container">
        <div className="about__grid">
          {/* Left column – text */}
          <div className="about__left">
            <SectionHeader 
              label="Quiénes Somos"
              title="El acceso a la justicia comienza con el acceso a la información"
            />

            <p className="about__text">
              <strong>Abogados del Ecuador</strong> nace de la convicción de que toda persona merece encontrar
              al profesional adecuado para defender sus derechos. No somos una firma de abogados
              ni garantizamos resultados, porque no ejercemos el derecho.
            </p>
            <p className="about__text">
              Lo que hacemos es presentar las opciones para que cada persona tome su propia
              decisión informada. Creemos en la profesionalidad, en la ética y en el deber de quienes
              ejercen esta noble profesión.
            </p>

            <blockquote className="about__quote">
              "El derecho no es solo un conjunto de normas, es la expresión de la voluntad
              de una sociedad organizada. Nuestra misión es hacer visible a quienes dedican
              su vida a interpretarlo y defenderlo."
            </blockquote>

            <a href="#directorio" className="btn-primary" onClick={(e) => {
              e.preventDefault();
              document.querySelector('#directorio')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Ver el Directorio
            </a>
          </div>

          {/* Right column – features */}
          <div className="about__right">
            <div className="about__image-block">
              {/* Decorative block */}
              <div className="about__image-deco" aria-hidden="true">
                <div className="about__image-inner">
                  <Scale size={80} strokeWidth={0.8} />
                  <p className="about__image-tagline">
                    Verificamos.<br />Informamos.<br />Conectamos.
                  </p>
                  <span className="about__image-sub">
                    Consejo de la Judicatura · CENESCYT
                  </span>
                </div>
              </div>
            </div>

            <div className="about__features">
              {FEATURES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="about__feature">
                  <div className="about__feature-icon">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="about__feature-title">{title}</h4>
                    <p className="about__feature-desc">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
