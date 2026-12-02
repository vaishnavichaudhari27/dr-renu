import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Gauge, ShieldCheck, Stethoscope } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { PROCEDURES_LIST } from '../../data/servicesData';
import LaparoscopicProceduresSection from '../../components/LaparoscopicProceduresSection';
import './Procedures.css';

export default function Procedures() {
  const { navigate } = useRouter();
  const gridRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-item-card', {
        y: 20,
        duration: 0.52,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="services-landing">
      <section className="inner-hero">
        <div className="renu-container inner-hero-content">
          <div className="inner-breadcrumb">
            <button type="button" onClick={() => navigate('/')}>Home</button>
            <span>/</span>
            <span>Laparoscopic &amp; Surgical Procedures</span>
          </div>
          <h1>Surgical &amp; Laparoscopic Procedures</h1>
          <p>
            Minimally invasive keyhole surgeries, laser proctology, endoscopy, and colonoscopy performed with precision and safety by Dr. Renu Pimpale.
          </p>
        </div>
      </section>

      <LaparoscopicProceduresSection />

      <section className="services-grid-wrap">
        <div className="renu-container">
          <div className="services-process-strip">
            <div className="process-step-card">
              <span className="process-step-icon"><Stethoscope size={20} /></span>
              <div>
                <strong>1. Clinical Evaluation</strong>
                <span>Detailed diagnosis &amp; imaging review</span>
              </div>
            </div>
            <div className="process-step-card">
              <span className="process-step-icon"><ShieldCheck size={20} /></span>
              <div>
                <strong>2. Keyhole / Laser Precision</strong>
                <span>Smaller incisions &amp; minimal tissue trauma</span>
              </div>
            </div>
            <div className="process-step-card">
              <span className="process-step-icon"><Gauge size={20} /></span>
              <div>
                <strong>3. Faster Recovery</strong>
                <span>Shorter hospital stay &amp; dedicated follow-up</span>
              </div>
            </div>
          </div>

          <div ref={gridRef} className="services-card-grid">
            {PROCEDURES_LIST.map((proc) => (
              <article key={proc.slug} className="service-item-card">
                <div className="service-card-media">
                  <img src={proc.image} alt={proc.title} loading="lazy" />
                </div>
                <div className="service-card-body">
                  <h3>{proc.title}</h3>
                  <p>{proc.summary}</p>
                  <button
                    type="button"
                    className="renu-pill-btn"
                    style={{ alignSelf: 'flex-start', padding: '9px 18px', fontSize: 13 }}
                    onClick={() => navigate(proc.path)}
                  >
                    <span>View Procedure</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
