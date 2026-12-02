import { ArrowRight, CalendarDays, CheckCircle2, Phone } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { CLINIC_INFO } from '../../data/siteData';
import { CONDITIONS_LIST } from '../../data/servicesData';
import './Procedures.css';

export default function ProcedureDetail({ procedure }) {
  const { navigate } = useRouter();
  const relatedConds = CONDITIONS_LIST.filter((c) =>
    procedure.relatedConditions?.includes(c.slug)
  );

  return (
    <div>
      <section className="inner-hero">
        <div className="renu-container inner-hero-content">
          <div className="inner-breadcrumb">
            <button type="button" onClick={() => navigate('/')}>Home</button>
            <span>/</span>
            <button type="button" onClick={() => navigate('/procedures')}>Procedures</button>
            <span>/</span>
            <span>{procedure.title}</span>
          </div>
          <h1>{procedure.title}</h1>
          <p>{procedure.summary}</p>
        </div>
      </section>

      <section className="detail-body-section">
        <div className="renu-container detail-layout">
          <div className="detail-main-card">
            <img
              src={procedure.image}
              alt={procedure.title}
              className="detail-hero-img"
            />

            <div className="detail-block">
              <h2>Surgical Process &amp; Care Pathway</h2>
              <ul className="detail-list">
                {procedure.process.map((step, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={17} color="#a81c79" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {procedure.benefits?.length > 0 && (
              <div className="detail-block" style={{ marginBottom: 0 }}>
                <h2>Key Clinical Benefits</h2>
                <ul className="detail-list">
                  {procedure.benefits.map((b, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={17} color="#631683" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="detail-sidebar">
            <div className="detail-side-box is-purple">
              <h3>Schedule a Surgical Consultation</h3>
              <p style={{ fontSize: 13.5, lineHeight: 1.6, marginBottom: 16, opacity: 0.9 }}>
                Discuss {procedure.title} directly with Dr. Renu Pimpale (MBBS, MS, FMAS, FIAGES).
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

            {relatedConds.length > 0 && (
              <div className="detail-side-box">
                <h3>Related Conditions</h3>
                {relatedConds.map((cond) => (
                  <button
                    key={cond.slug}
                    type="button"
                    className="related-link-btn"
                    onClick={() => navigate(cond.path)}
                  >
                    <span>{cond.title}</span>
                    <ArrowRight size={15} />
                  </button>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
