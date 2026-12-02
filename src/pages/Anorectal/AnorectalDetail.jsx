import { ArrowRight, CalendarDays, CheckCircle2, Phone } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { CLINIC_INFO } from '../../data/siteData';
import './Anorectal.css';

export default function AnorectalDetail({ item }) {
  const { navigate } = useRouter();

  return (
    <div>
      <section className="inner-hero">
        <div className="renu-container inner-hero-content">
          <div className="inner-breadcrumb">
            <button type="button" onClick={() => navigate('/')}>Home</button>
            <span>/</span>
            <button type="button" onClick={() => navigate('/anorectal-surgeries')}>Anorectal Surgeries</button>
            <span>/</span>
            <span>{item.title}</span>
          </div>
          <h1>{item.title}</h1>
          <p>{item.summary}</p>
        </div>
      </section>

      <section className="detail-body-section">
        <div className="renu-container detail-layout">
          <div className="detail-main-card">
            <img src={item.image} alt={item.title} className="detail-hero-img" />

            <div className="detail-block">
              <h2>Causes &amp; Risk Factors</h2>
              <ul className="detail-list">
                {item.causes.map((c, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={17} color="#a81c79" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-block">
              <h2>Common Symptoms</h2>
              <ul className="detail-list">
                {item.symptoms.map((s, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={17} color="#631683" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-block" style={{ marginBottom: 0 }}>
              <h2>Treatment Options</h2>
              <p>{item.treatment}</p>
            </div>
          </div>

          <aside className="detail-sidebar">
            <div className="detail-side-box is-purple">
              <h3>Private Proctology Consultation</h3>
              <p style={{ fontSize: 13.5, lineHeight: 1.6, marginBottom: 16, opacity: 0.9 }}>
                Consult female proctologist &amp; colorectal surgeon Dr. Renu Pimpale for gentle evaluation and laser care.
              </p>
              <button
                type="button"
                className="renu-outline-btn"
                style={{ width: '100%', justifyContent: 'center', marginBottom: 10 }}
                onClick={() => navigate('/contact-us')}
              >
                <CalendarDays size={16} />
                <span>Book Appointment</span>
              </button>
              <a
                href={CLINIC_INFO.phone1Href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 7,
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#fff',
                  marginTop: 6,
                }}
              >
                <Phone size={15} />
                <span>{CLINIC_INFO.phone1}</span>
              </a>
            </div>

            <div className="detail-side-box">
              <h3>Related Laser Procedure</h3>
              <button
                type="button"
                className="related-link-btn"
                onClick={() => navigate('/services/laser-piles-treatment')}
              >
                <span>Laser Piles Treatment</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
