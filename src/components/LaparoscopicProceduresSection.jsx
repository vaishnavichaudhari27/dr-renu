import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRouter } from '../context/RouterContext';
import './LaparoscopicProceduresSection.css';

gsap.registerPlugin(ScrollTrigger);

const LEFT_PROCEDURES = [
  {
    slug: 'laparoscopic-cholecystectomy',
    path: '/services/laparoscopic-cholecystectomy',
    title: 'Laparoscopic Cholecystectomy',
    description: 'Advanced surgical technique for gallbladder removal with minimal incisions.',
    icon: '/renu-assets/laparoscopy/icon-gallbladder.svg',
    iconAlt: 'Gallbladder medical line icon',
  },
  {
    slug: 'laparoscopic-appendicectomy',
    path: '/services/laparoscopic-appendicectomy',
    title: 'Laparoscopic Appendicectomy',
    description: 'Surgical procedure to remove the appendix with minimal incisions.',
    icon: '/renu-assets/laparoscopy/icon-appendix.svg',
    iconAlt: 'Appendix medical line icon',
  },
  {
    slug: 'laparoscopic-hernia-treatment',
    path: '/services/laparoscopic-hernia-treatment',
    title: 'Laparoscopic Hernia Treatment',
    description: 'Repairing hernias with advanced minimally invasive surgical techniques.',
    icon: '/renu-assets/laparoscopy/icon-hernia.svg',
    iconAlt: 'Hernia medical line icon',
  },
];

const RIGHT_PROCEDURES = [
  {
    slug: 'laparoscopic-fundoplication',
    path: '/services/laparoscopic-fundoplication',
    title: 'Laparoscopic Fundoplication',
    description: 'Advanced surgery to address reflux issues with minimal invasiveness.',
    icon: '/renu-assets/laparoscopy/icon-fundoplication.svg',
    iconAlt: 'Stomach fundoplication medical line icon',
  },
  {
    slug: 'laparoscopic-splenectomy',
    path: '/services/laparoscopic-splenectomy',
    title: 'Laparoscopic Splenectomy',
    description: 'Removing the spleen using minimally invasive surgical methods.',
    icon: '/renu-assets/laparoscopy/icon-splenectomy.svg',
    iconAlt: 'Spleen medical line icon',
  },
  {
    slug: 'laparoscopic-hemicolectomy',
    path: '/services/laparoscopic-hemicolectomy',
    title: 'Laparoscopic Hemicolectomy',
    description: 'Resecting part of the colon with advanced minimally invasive techniques.',
    icon: '/renu-assets/laparoscopy/icon-colon.svg',
    iconAlt: 'Colon medical line icon',
  },
];

function ProcedureShowcaseCard({ item, align, onSelect }) {
  return (
    <button
      type="button"
      className={`lap-proc-card ${align === 'left' ? 'is-left-col' : 'is-right-col'}`}
      onClick={() => onSelect(item.path)}
    >
      <div className="lap-proc-icon-circle">
        <img src={item.icon} alt={item.iconAlt} />
      </div>
      <span className="lap-proc-divider" aria-hidden="true" />
      <div className="lap-proc-copy">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </button>
  );
}

export default function LaparoscopicProceduresSection() {
  const { navigate } = useRouter();
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.lap-header-anim', {
        y: 20,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.lap-center-reveal', {
        scale: 0.92,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.lap-showcase-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.is-left-col', {
        x: -26,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.lap-showcase-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.is-right-col', {
        x: 26,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.lap-showcase-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.to('.lap-ot-light', {
        y: 7,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.lap-ring-arc', {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="lap-section"
      aria-label="Laparoscopic Procedures"
    >
      {/* Background OT ambience & decorative gradients */}
      <div className="lap-bg-ambience" aria-hidden="true" />
      <div className="lap-glow-tl" aria-hidden="true" />
      <div className="lap-glow-center" aria-hidden="true" />
      <img
        src="/renu-assets/consult/ot-surgical-light.svg"
        alt=""
        aria-hidden="true"
        className="lap-ot-light"
      />

      <div className="renu-container lap-inner">
        {/* Centered Header */}
        <header className="lap-header">
          <div className="lap-eyebrow lap-header-anim">
            <span className="lap-eyebrow-line" aria-hidden="true" />
            <span>OUR EXPERTISE</span>
            <span className="lap-eyebrow-line is-right" aria-hidden="true" />
          </div>

          <h2 className="lap-title lap-header-anim">
            Laparoscopic <span>Procedures</span>
          </h2>

          <div className="lap-subtitle-pill lap-header-anim">
            Advanced Minimally Invasive Surgical Solutions
          </div>
        </header>

        {/* Symmetrical 3-Column Radial Composition */}
        <div className="lap-showcase-grid">
          {/* Left Column (3 procedures) */}
          <div className="lap-col lap-col-left">
            {LEFT_PROCEDURES.map((proc) => (
              <ProcedureShowcaseCard
                key={proc.slug}
                item={proc}
                align="left"
                onSelect={navigate}
              />
            ))}
          </div>

          {/* Center Circular Surgeon Portrait */}
          <div className="lap-center-col lap-center-reveal">
            <div className="lap-circle-outer">
              <svg
                className="lap-ring-arc"
                viewBox="0 0 400 400"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="lapArcGrad" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#7B168F" />
                    <stop offset="0.5" stopColor="#D82BCB" />
                    <stop offset="1" stopColor="#FCE8FC" />
                  </linearGradient>
                </defs>
                <circle
                  cx="200"
                  cy="200"
                  r="192"
                  stroke="url(#lapArcGrad)"
                  strokeWidth="6"
                  strokeDasharray="280 90 180 90"
                  strokeLinecap="round"
                />
              </svg>

              <div className="lap-circle-inner">
                <img
                  src="/renu-assets/hero-ot-bg.png"
                  alt=""
                  aria-hidden="true"
                  className="lap-circle-ot-bg"
                />
                <img
                  src="/renu-assets/dr-renu-ot-surgeon.png"
                  alt="Dr. Renu Pimpale in surgical scrubs performing laparoscopic care"
                  className="lap-surgeon-photo"
                />
              </div>
            </div>
          </div>

          {/* Right Column (3 procedures) */}
          <div className="lap-col lap-col-right">
            {RIGHT_PROCEDURES.map((proc) => (
              <ProcedureShowcaseCard
                key={proc.slug}
                item={proc}
                align="right"
                onSelect={navigate}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom purple-pink wave decoration */}
      <img
        src="/renu-assets/consult/bottom-wave.svg"
        alt=""
        aria-hidden="true"
        className="lap-bottom-wave"
      />
    </section>
  );
}
