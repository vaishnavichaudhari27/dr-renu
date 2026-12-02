import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { TESTIMONIALS } from '../../data/siteData';
import './Testimonials.css';

export default function Testimonials() {
  const { navigate } = useRouter();
  const [activeIdx, setActiveIdx] = useState(0);
  const current = TESTIMONIALS[activeIdx];
  const gridRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.test-review-card', {
        y: 20,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="testimonials-page">
      <section className="inner-hero">
        <div className="renu-container inner-hero-content">
          <div className="inner-breadcrumb">
            <button type="button" onClick={() => navigate('/')}>Home</button>
            <span>/</span>
            <span>Testimonials</span>
          </div>
          <h1>What Our Patients Say</h1>
          <p>
            Genuine feedback and recovery experiences shared by patients treated by Dr. Renu Pimpale across Pune and Pimpri-Chinchwad.
          </p>
        </div>
      </section>

      <section className="test-slider-wrap">
        <div className="renu-container">
          <div className="test-featured-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 3 }}>
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} size={18} fill="#f5b301" stroke="#f5b301" />
                ))}
              </div>
              <Quote size={34} color="#e2a8d3" />
            </div>

            <p className="test-featured-quote">“{current.quote}”</p>
            <div className="test-reviewer">— {current.name}</div>
          </div>

          <div className="test-slider-controls">
            <button
              type="button"
              className="renu-test-arrow"
              onClick={() => setActiveIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <span style={{ fontSize: 13.5, fontWeight: 700, color: '#480c63' }}>
              {activeIdx + 1} / {TESTIMONIALS.length}
            </span>
            <button
              type="button"
              className="renu-test-arrow"
              onClick={() => setActiveIdx((i) => (i + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <section className="test-grid-section">
        <div className="renu-container">
          <div ref={gridRef} className="test-cards-grid">
            {TESTIMONIALS.map((item) => (
              <article key={item.id} className="test-review-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: 3 }}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} size={15} fill="#f5b301" stroke="#f5b301" />
                    ))}
                  </div>
                  <Quote size={24} color="#e2a8d3" />
                </div>
                <p>“{item.quote}”</p>
                <div className="test-reviewer">{item.name}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
