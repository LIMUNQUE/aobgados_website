import { VALUES, PRINCIPLES } from '../../data/values';
import SectionHeader from '../ui/SectionHeader';
import './Values.css';

export default function Values() {
  return (
    <section className="values" id="valores">
      <div className="values__bg" aria-hidden="true" />

      <div className="container">
        {/* Header */}
        <SectionHeader 
          className="values__header"
          labelColor="var(--gold)"
          label="Nuestra Filosofía"
          title={<>Los valores que guían<br />cada decisión</>}
        />

        {/* Values cards */}
        <div className="values__grid">
          {VALUES.map(({ icon: Icon, title, desc, num }) => (
            <div key={title} className="values__card">
              <span className="values__card-num">{num}</span>
              <div className="values__card-icon">
                <Icon size={28} strokeWidth={1.2} />
              </div>
              <h3 className="values__card-title">{title}</h3>
              <p className="values__card-desc">{desc}</p>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="values__mv">
          {PRINCIPLES.map(({ label, text }) => (
            <div key={label} className="values__mv-item">
              <span className="values__mv-label section-label">{label}</span>
              <p className="values__mv-text">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
