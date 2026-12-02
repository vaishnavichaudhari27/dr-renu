import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { ANORECTAL_LIST } from '../../data/servicesData';
import './Anorectal.css';

export default function Anorectal() {
  const { navigate } = useRouter();
  const gridRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-item-card', {
        y: 20,
        duration: 0.55,
        stagger: 0.08,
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
            <span>Anorectal Surgeries</span>
          </div>
          <h1>Anorectal Surgeries &amp; Laser Proctology</h1>
          <p>
            Discreet, compassionate, and advanced laser and minimally invasive treatment for Hemorrhoids (Piles), Anal Fissure, Anal Fistula, and Pilonidal Sinus by Dr. Renu Pimpale.
          </p>
        </div>
      </section>

      <section className="services-grid-wrap">
        <div className="renu-container">
          <div className="services-process-strip">
            <div className="process-step-card">
              <span className="process-step-icon"><HeartHandshake size={20} /></span>
              <div>
                <strong>Female Proctologist</strong>
                <span>Comfortable &amp; discreet consultation</span>
              </div>
            </div>
            <div className="process-step-card">
              <span className="process-step-icon"><Sparkles size={20} /></span>
              <div>
                <strong>Laser &amp; Minimal Access</strong>
                <span>Reduced pain &amp; minimal bleeding</span>
              </div>
            </div>
            <div className="process-step-card">
              <span className="process-step-icon"><ShieldCheck size={20} /></span>
              <div>
                <strong>Structured Follow-Up</strong>
                <span>Complete recovery &amp; dietary guidance</span>
              </div>
            </div>
          </div>

          <div ref={gridRef} className="services-card-grid anorectal-two-grid">
            {ANORECTAL_LIST.map((item) => (
              <article key={item.slug} className="service-item-card">
                <div className="service-card-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="service-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <button
                    type="button"
                    className="renu-pill-btn"
                    style={{ alignSelf: 'flex-start', padding: '9px 18px', fontSize: 13 }}
                    onClick={() => navigate(item.path)}
                  >
                    <span>Explore Treatment</span>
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
