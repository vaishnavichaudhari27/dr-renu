import { ArrowRight, CalendarDays, CheckCircle2, Phone } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { CLINIC_INFO } from '../../data/siteData';
import { PROCEDURES_LIST } from '../../data/servicesData';
import './Conditions.css';

export default function ConditionDetail({ condition }) {
  const { navigate } = useRouter();
  const relatedProcs = PROCEDURES_LIST.filter((p) =>
    condition.relatedProcedures?.includes(p.slug)
  );

  return (
    <div>
      <section className="inner-hero">
        <div className="renu-container inner-hero-content">
          <div className="inner-breadcrumb">
            <button type="button" onClick={() => navigate('/')}>Home</button>
            <span>/</span>
            <button type="button" onClick={() => navigate('/conditions')}>Conditions</button>
            <span>/</span>
            <span>{condition.title}</span>
          </div>
          <h1>{condition.title}</h1>
          <p>{condition.summary}</p>
        </div>
      </section>

      <section className="detail-body-section">
        <div className="renu-container detail-layout">
          <div className="detail-main-card">
            <img
              src={condition.image}
              alt={condition.title}
              className="detail-hero-img"
            />

            <div className="detail-block">
              <h2>Common Causes</h2>
              <ul className="detail-list">
                {condition.causes.map((c, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={17} color="#a81c79" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-block">
              <h2>Key Symptoms</h2>
              <ul className="detail-list">
                {condition.symptoms.map((s, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={17} color="#631683" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-block" style={{ marginBottom: 0 }}>
              <h2>Clinical &amp; Surgical Approach</h2>
              <p>{condition.approach}</p>
            </div>
          </div>

          <aside className="detail-sidebar">
            <div className="detail-side-box is-purple">
              <h3>Consult Dr. Renu Pimpale</h3>
              <p style={{ fontSize: 13.5, lineHeight: 1.6, marginBottom: 16, opacity: 0.9 }}>
                Get an accurate diagnosis and personalized treatment plan across Hinjawadi, Baner, Wakad &amp; Aundh.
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

            {relatedProcs.length > 0 && (
              <div className="detail-side-box">
                <h3>Related Surgical Procedures</h3>
                {relatedProcs.map((proc) => (
                  <button
                    key={proc.slug}
                    type="button"
                    className="related-link-btn"
                    onClick={() => navigate(proc.path)}
                  >
                    <span>{proc.title}</span>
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
