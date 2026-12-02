import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { CONDITIONS_LIST } from '../../data/servicesData';
import './Conditions.css';

const CONDITION_FILTERS = [
  { id: 'all', label: 'All Conditions (15)' },
  {
    id: 'gi',
    label: 'GI & Abdominal',
    slugs: [
      'acute-pain-abdomen',
      'gastritis-acid-reflux-acidity',
      'gallstones',
      'appendicitis',
      'hernia',
      'ulcers',
      'acute-colitis',
    ],
  },
  {
    id: 'lumps',
    label: 'Lumps, Cysts & Soft Tissue',
    slugs: ['breast-lumps', 'cancer', 'lipoma', 'sebaceous-cyst', 'nail-infections'],
  },
  {
    id: 'vascular',
    label: 'Vascular & Urology',
    slugs: ['diabetic-foot', 'hydrocele', 'kidney-stones'],
  },
];

export default function Conditions() {
  const { navigate } = useRouter();
  const [activeFilter, setActiveFilter] = useState('all');
  const gridRef = useRef(null);

  const currentTab = CONDITION_FILTERS.find((f) => f.id === activeFilter);
  const visibleConditions =
    activeFilter === 'all'
      ? CONDITIONS_LIST
      : CONDITIONS_LIST.filter((c) => currentTab?.slugs?.includes(c.slug));

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-item-card', {
        y: 18,
        duration: 0.48,
        stagger: 0.04,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }, gridRef);

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <div className="services-landing">
      <section className="inner-hero">
        <div className="renu-container inner-hero-content">
          <div className="inner-breadcrumb">
            <button type="button" onClick={() => navigate('/')}>Home</button>
            <span>/</span>
            <span>Conditions Treated</span>
          </div>
          <h1>Conditions We Treat</h1>
          <p>
            Comprehensive diagnostic and surgical care by Dr. Renu Pimpale for gastrointestinal, abdominal, breast, vascular, and soft-tissue conditions in Pune.
          </p>
        </div>
      </section>

      <section className="services-grid-wrap">
        <div className="renu-container">
          <div className="services-filter-bar" role="tablist" aria-label="Filter conditions">
            {CONDITION_FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                className={`services-filter-pill ${activeFilter === tab.id ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div ref={gridRef} className="services-card-grid">
            {visibleConditions.map((cond) => (
              <article key={cond.slug} className="service-item-card">
                <div className="service-card-media">
                  <img src={cond.image} alt={cond.title} loading="lazy" />
                </div>
                <div className="service-card-body">
                  <h3>{cond.title}</h3>
                  <p>{cond.summary}</p>
                  <button
                    type="button"
                    className="renu-pill-btn"
                    style={{ alignSelf: 'flex-start', padding: '9px 18px', fontSize: 13 }}
                    onClick={() => navigate(cond.path)}
                  >
                    <span>Explore Condition</span>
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
