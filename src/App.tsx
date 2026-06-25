import { useState } from 'react';
import { 
  Brain, 
  Activity, 
  Stethoscope, 
  CheckCircle, 
  ChevronDown, 
  MapPin, 
  Clock, 
  CreditCard,
  ArrowRight
} from 'lucide-react';
import './index.css';

function App() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    if (activeFaq === index) {
      setActiveFaq(null);
    } else {
      setActiveFaq(index);
    }
  };

  const faqs = [
    {
      question: "¿Cuánto dura cada sesión de fisioterapia?",
      answer: "Cada sesión tiene una duración aproximada de 50 a 60 minutos, dependiendo de la evaluación inicial y las necesidades específicas de tu tratamiento."
    },
    {
      question: "¿Dónde se encuentran ubicados?",
      answer: "Nuestra clínica se encuentra en una zona céntrica y de fácil acceso, con estacionamiento disponible para la comodidad de nuestros pacientes."
    },
    {
      question: "¿Qué métodos de pago aceptan?",
      answer: "Aceptamos pagos en efectivo, transferencias bancarias y tarjetas de crédito/débito. También ofrecemos facilidades de pago para los paquetes de sesiones."
    },
    {
      question: "¿Necesito llevar algo a mi primera consulta?",
      answer: "Te recomendamos llevar ropa cómoda y cualquier estudio médico previo (radiografías, resonancias, etc.) relacionado con tu lesión o dolor."
    }
  ];

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <img src="/logo.png" alt="LFT Jesús Melo Logo" />
          </div>
          <ul className="nav-menu">
            <li><a href="#inicio" className="nav-link">Inicio</a></li>
            <li><a href="#especialidades" className="nav-link">Especialidades</a></li>
            <li><a href="#autoridad" className="nav-link">Nosotros</a></li>
            <li><a href="#agendar" className="nav-link">Paquetes</a></li>
            <li><a href="#faq" className="nav-link">FAQ</a></li>
          </ul>
          <a href="#contacto" className="btn btn-gold" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>
            Agendar Cita
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="inicio">
        <img src="/1.jpeg" alt="Especialista en Fisioterapia" className="hero-bg" />
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1 className="hero-title">Recupera tu movilidad y vive sin limitaciones.</h1>
          <p className="hero-subtitle">
            Fisioterapia especializada en rehabilitación neurológica, post-operatoria y traumatológica con un enfoque humano y profesional.
          </p>
          <a href="#agendar" className="btn btn-gold">
            Agendar Valoración Hoy <ArrowRight size={20} style={{ marginLeft: '10px' }} />
          </a>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="section specialties" id="especialidades">
        <div className="container">
          <div className="text-center">
            <h2 className="text-emerald" style={{ marginBottom: '1rem' }}>Nuestras Especialidades</h2>
            <p className="text-text-light" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Tratamientos diseñados para cada necesidad específica, utilizando la última tecnología y técnicas comprobadas.
            </p>
          </div>

          <div className="specialties-grid">
            <div className="card">
              <div className="card-icon">
                <Brain size={40} />
              </div>
              <h3>Rehabilitación Neurológica</h3>
              <p>"Tu cuerpo tiene memoria, ayúdalo a recordar."</p>
            </div>
            
            <div className="card">
              <div className="card-icon">
                <Stethoscope size={40} />
              </div>
              <h3>Post-Operatorio</h3>
              <p>"El éxito de tu cirugía depende de una rehabilitación experta."</p>
            </div>
            
            <div className="card">
              <div className="card-icon">
                <Activity size={40} />
              </div>
              <h3>Traumatología y Deporte</h3>
              <p>"Que una lesión no detenga tu ritmo."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emotional Banner */}
      <section className="emotional-banner">
        <div className="container">
          <p className="emotional-text">
            "La meta no es solo caminar, es recuperar la seguridad en cada paso que das."
          </p>
        </div>
      </section>

      {/* Authority Section */}
      <section className="section authority" id="autoridad">
        <div className="container">
          <div className="authority-content">
            <div className="authority-text">
              <h2 className="text-emerald" style={{ marginBottom: '1.5rem' }}>
                Especialistas certificados dedicados a tu recuperación integral
              </h2>
              <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                Conducidos por el <strong>L.F.T. Jesús Melo</strong>, nuestro equipo se enfoca en brindar una atención personalizada que trasciende el tratamiento del síntoma. 
              </p>
              <p style={{ marginBottom: '2rem', fontStyle: 'italic', color: 'var(--color-text-light)' }}>
                "El dolor no tiene por qué ser normal. Identificamos el origen para darte una solución real y duradera."
              </p>
              
              <div className="stats">
                <div className="stat-item">
                  <h4>10+</h4>
                  <p>Años de Experiencia</p>
                </div>
                <div className="stat-item">
                  <h4>500+</h4>
                  <p>Pacientes Recuperados</p>
                </div>
                <div className="stat-item">
                  <h4>100%</h4>
                  <p>Atención Personalizada</p>
                </div>
              </div>
            </div>
            <div className="authority-image">
              <img src="/2.jpeg" alt="Tratamiento de Fisioterapia" />
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="facilities">
        <div className="facilities-content">
          <h2 className="text-gold" style={{ marginBottom: '1.5rem' }}>Instalaciones de Primer Nivel</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
            Contamos con un espacio diseñado específicamente para tu recuperación. Equipamiento moderno, ambiente relajante y todas las herramientas necesarias para tu tratamiento de fisioterapia y rehabilitación.
          </p>
          <ul style={{ listStyle: 'none', marginBottom: '2rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}><CheckCircle size={20} className="text-gold" /> Áreas privadas de tratamiento</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}><CheckCircle size={20} className="text-gold" /> Gimnasio terapéutico equipado</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}><CheckCircle size={20} className="text-gold" /> Tecnología de última generación</li>
          </ul>
        </div>
        <div className="facilities-image"></div>
      </section>

      {/* Gallery Section */}
      <section className="section gallery" id="galeria">
        <div className="container">
          <h2 className="text-center text-emerald" style={{ marginBottom: '3rem' }}>Nuestras Instalaciones y Trabajo</h2>
          <div className="gallery-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem'
          }}>
            <img src="/4.jpeg" alt="Instalaciones 1" style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '15px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', transition: 'transform 0.3s ease' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
            <img src="/5.jpeg" alt="Instalaciones 2" style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '15px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', transition: 'transform 0.3s ease' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
            <img src="/6.jpeg" alt="Instalaciones 3" style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '15px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', transition: 'transform 0.3s ease' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
            <img src="/7.jpeg" alt="Instalaciones 4" style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '15px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', transition: 'transform 0.3s ease' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials">
        <div className="container">
          <h2 className="text-center text-emerald">Lo que dicen nuestros pacientes</h2>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">Llegué con un dolor crónico de rodilla que no me dejaba correr. Gracias al LFT Jesús y su diagnóstico preciso, hoy estoy de vuelta en las maratones.</p>
              <div className="testimonial-author">
                <div className="testimonial-author-img">M</div>
                <div>
                  <h4 className="text-emerald-deep">Miguel Ramírez</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-light)' }}>Deportista</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">Después de mi cirugía de hombro, tenía mucho miedo de no recuperar la movilidad. La paciencia y profesionalismo que encontré aquí fueron clave.</p>
              <div className="testimonial-author">
                <div className="testimonial-author-img">A</div>
                <div>
                  <h4 className="text-emerald-deep">Ana Silvia</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-light)' }}>Paciente Post-Operatorio</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">El enfoque humano de la clínica es increíble. No eres solo un número más, realmente se preocupan por que entiendas tu cuerpo y sanes.</p>
              <div className="testimonial-author">
                <div className="testimonial-author-img">C</div>
                <div>
                  <h4 className="text-emerald-deep">Carlos D.</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-light)' }}>Rehabilitación Neurológica</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section benefits bg-pearl">
        <div className="container">
          <h2 className="text-center text-emerald" style={{ marginBottom: '3rem' }}>
            ¿Por qué elegirnos?
          </h2>
          
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="benefit-icon">
                <CheckCircle size={32} />
              </div>
              <h4>Planes 100% Personalizados</h4>
              <p className="text-text-light">Tratamientos adaptados a tu condición específica y objetivos de recuperación.</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">
                <Activity size={32} />
              </div>
              <h4>Identificación del Origen Real</h4>
              <p className="text-text-light">Tecnología y experiencia para diagnosticar la verdadera causa de tu dolor.</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">
                <Stethoscope size={32} />
              </div>
              <h4>Reducción de Secuelas</h4>
              <p className="text-text-light">Prevención y tratamiento de secuelas y dolor crónico a largo plazo.</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">
                <Brain size={32} />
              </div>
              <h4>Acompañamiento Profesional</h4>
              <p className="text-text-light">Estaremos contigo en cada paso de tu proceso de rehabilitación.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="offer" id="agendar">
        <div className="container">
          <div className="offer-box">
            <h2 className="offer-title">La constancia es el mejor analgésico.</h2>
            <div className="offer-price">
              <span>$</span>5,200
            </div>
            <h3 style={{ marginBottom: '1rem', color: 'var(--color-gold)' }}>Paquete de 10 Sesiones</h3>
            <p className="offer-desc">
              Protege tu salud y tu economía. Un plan diseñado para asegurar tu recuperación completa.
            </p>
            <p style={{ marginBottom: '2.5rem', fontStyle: 'italic', fontWeight: 300 }}>
              "Ahorra mientras sanas. El primer paso hacia tu nueva vida comienza aquí."
            </p>
            <a href="#comprar" className="btn btn-gold" style={{ padding: '1.2rem 3rem', fontSize: '1.2rem' }}>
              Adquirir Paquete Ahora
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq" id="faq">
        <div className="container">
          <h2 className="text-center text-emerald">Preguntas Frecuentes</h2>
          <div className="faq-container">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${activeFaq === index ? 'active' : ''}`}
                onClick={() => toggleFaq(index)}
              >
                <div className="faq-question">
                  {faq.question}
                  <ChevronDown 
                    size={20} 
                    style={{ 
                      transform: activeFaq === index ? 'rotate(180deg)' : 'rotate(0)',
                      transition: 'transform 0.3s ease'
                    }} 
                  />
                </div>
                <div className="faq-answer">
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contacto">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="logo" style={{ marginBottom: '1rem' }}>
                <img src="/logo.png" alt="LFT Jesús Melo Logo" style={{ height: '80px', filter: 'brightness(0) invert(1)' }} />
              </div>
              <p style={{ opacity: 0.8, marginBottom: '1.5rem' }}>
                Fisioterapia especializada con un enfoque humano. Recupera tu bienestar y vuelve a tu ritmo de vida.
              </p>
              <div className="social-icons">
                <a href="https://www.facebook.com/profile.php?id=61572035997065" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href="https://www.instagram.com/l.f.t.jesus_melo?" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href="https://www.tiktok.com/@jesusmelo26?" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
                </a>
              </div>
            </div>
            
            <div className="footer-col">
              <h4>Enlaces Rápidos</h4>
              <ul className="footer-links">
                <li><a href="#especialidades">Especialidades</a></li>
                <li><a href="#autoridad">Nosotros</a></li>
                <li><a href="#agendar">Paquetes</a></li>
                <li><a href="#faq">Preguntas Frecuentes</a></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h4>Contacto</h4>
              <ul className="footer-links">
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', lineHeight: '1.4' }}>
                  <MapPin size={24} className="text-gold" style={{ flexShrink: 0 }} /> 
                  <span>Lomas del Mar 689, Deportivo, Acapulco de Juárez, Guerrero 39690</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Clock size={18} className="text-gold" /> Lun - Vie: 9:00 - 19:00 hrs
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CreditCard size={18} className="text-gold" /> Múltiples formas de pago
                </li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} LFT Jesús Melo. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Widget */}
      <a href="https://wa.me/5212223650536" target="_blank" rel="noopener noreferrer" className="whatsapp-widget" aria-label="Chat on WhatsApp">
        <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
        </svg>
      </a>
    </>
  );
}

export default App;
