import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { useContactForm } from '../../hooks/useContactForm';
import SectionHeader from '../ui/SectionHeader';
import './Contacto.css';

export default function Contacto() {
  const { form, sent, handleChange, handleSubmit, resetForm } = useContactForm();

  return (
    <section className="contacto" id="contacto">
      <div className="container">
        <div className="contacto__grid">

          {/* Left – info */}
          <div className="contacto__info">
            <SectionHeader 
              label="Contacto" 
              labelColor="var(--gold)"
              title="¿Tienes preguntas sobre el directorio?" 
              subtitle="Contáctanos para consultas sobre el directorio o si deseas formar parte de nuestra red de profesionales del derecho." 
            />

            <ul className="contacto__details">
              <li>
                <div className="contacto__detail-icon"><Mail size={18} strokeWidth={1.5} /></div>
                <div>
                  <span className="contacto__detail-label">Correo Electrónico</span>
                  <a href="mailto:info@abogadosdelecuador.com">info@abogadosdelecuador.com</a>
                </div>
              </li>
              <li>
                <div className="contacto__detail-icon"><Phone size={18} strokeWidth={1.5} /></div>
                <div>
                  <span className="contacto__detail-label">Teléfono</span>
                  <a href="tel:+5930999000000">+593 09 9900 0000</a>
                </div>
              </li>
              <li>
                <div className="contacto__detail-icon"><MapPin size={18} strokeWidth={1.5} /></div>
                <div>
                  <span className="contacto__detail-label">Ubicación</span>
                  <span>Quito, Ecuador</span>
                </div>
              </li>
            </ul>

            <div className="contacto__nota">
              <p>
                * Este es un directorio informativo. No brindamos asesoría legal directa
                ni representamos a ningún profesional del listado.
              </p>
            </div>
          </div>

          {/* Right – form */}
          <div className="contacto__form-wrap">
            {sent ? (
              <div className="contacto__success">
                <CheckCircle size={48} strokeWidth={1} />
                <h3>¡Mensaje Enviado!</h3>
                <p>Nos pondremos en contacto contigo a la brevedad posible.</p>
                <button className="btn-outline" onClick={resetForm}>
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form className="contacto__form" onSubmit={handleSubmit}>
                <h3 className="contacto__form-title">Escríbenos</h3>

                <div className="form-group">
                  <label htmlFor="nombre">Nombre completo</label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    placeholder="Juan Pérez"
                    value={form.nombre}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Correo electrónico</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="juan@correo.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="mensaje">Mensaje</label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={5}
                    placeholder="Escribe tu consulta o solicitud de inclusión al directorio…"
                    value={form.mensaje}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Enviar Mensaje <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
