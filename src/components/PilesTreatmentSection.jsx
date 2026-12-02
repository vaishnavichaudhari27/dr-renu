import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Phone } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { CLINIC_INFO } from '../data/siteData';
import './PilesTreatmentSection.css';

gsap.registerPlugin(ScrollTrigger);

const LASER_BENEFITS = [
  {
    id: 'precision',
    icon: '/renu-assets/piles/icon-precision.svg',
    label: 'Precision\nHealing',
    alt: 'Precision healing target icon',
  },
  {
    id: 'reduced-risks',
    icon: '/renu-assets/piles/icon-reduced-risks.svg',
    label: 'Reduced\nRisks',
    alt: 'Reduced risks shield icon',
  },
  {
    id: 'speedy-recovery',
    icon: '/renu-assets/piles/icon-speedy-recovery.svg',
    label: 'Speedy\nRecovery',
    alt: 'Speedy recovery clock icon',
  },
  {
    id: 'personalized-care',
    icon: '/renu-assets/piles/icon-personalized-care.svg',
    label: 'Personalized\nCare',
    alt: 'Personalized care hands icon',
  },
];

export default function PilesTreatmentSection() {
  const { navigate } = useRouter();
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.piles-left-anim', {
        y: 18,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.piles-patient-reveal', {
        x: 24,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.piles-right-col',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.piles-zoom-circle', {
        scale: 0.85,
        duration: 0.65,
        ease: 'back.out(1.4)',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.piles-right-col',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.to('.piles-float-card', {
        y: -6,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.piles-benefit-circle', {
        y: -3,
        duration: 2.4,
        stagger: 0.25,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="piles-section"
      aria-label="Laser Piles Treatment in Pune"
    >
      <div className="piles-soft-glow" aria-hidden="true" />

      <div className="renu-container piles-container">
        <div className="piles-grid">
          {/* Left Column: Heading, Intro, 4 Benefits, CTA Card, Buttons */}
          <div className="piles-left-col">
            <div className="piles-eyebrow piles-left-anim">
              <span className="piles-eyebrow-line" aria-hidden="true" />
              <span className="piles-eyebrow-pill">Piles Treatment in Pune</span>
              <span className="piles-eyebrow-line is-right" aria-hidden="true" />
            </div>

            <div className="piles-heading-wrap piles-left-anim">
              <h2 className="piles-heading">
                Say Goodbye to
                <span>
                  Piles <em>Discomfort</em>
                </span>
              </h2>
              <svg
                className="piles-heading-swoosh"
                viewBox="0 0 360 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8C95 2 225 2 356 9"
                  stroke="url(#pilesSwoosh)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="pilesSwoosh" x1="2" y1="6" x2="356" y2="6" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#7B168F" />
                    <stop offset="0.6" stopColor="#D82BCB" />
                    <stop offset="1" stopColor="#FCE8FC" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <p className="piles-lead piles-left-anim">
              Every year, lots of people experience <strong>PILES</strong> discomfort.
            </p>

            <p className="piles-para piles-left-anim">
              Piles, also known as Hemorrhoids or Bawasir, are swollen veins in the
              rectum and anal canal caused by increased pressure, leading to tissue
              swelling.
            </p>

            <p className="piles-para piles-left-anim">
              This condition can be associated with factors like stress, sleep
              disturbances, constipation, and dietary habits.
            </p>

            <p className="piles-para piles-left-anim">
              So, let&apos;s say goodbye to discomfort and hello to a pain-free life with
              advanced <strong className="piles-kw">Laser Piles Treatment</strong>, led
              by <strong className="piles-kw">Dr. Renu Pimpale</strong>.
            </p>

            {/* Benefits Strip */}
            <div className="piles-benefits-box piles-left-anim">
              <div className="piles-benefits-heading-pill">
                Here&apos;s Why Laser Therapy Stands Out:
              </div>
              <div className="piles-benefits-row">
                {LASER_BENEFITS.map((item) => (
                  <div key={item.id} className="piles-benefit-item">
                    <div className="piles-benefit-circle">
                      <img src={item.icon} alt={item.alt} />
                    </div>
                    <span className="piles-benefit-label">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlighted CTA Message Card */}
            <div className="piles-cta-card piles-left-anim">
              <span className="piles-cta-leaf" aria-hidden="true">
                <img src="/renu-assets/piles/icon-leaf-badge.svg" alt="" />
              </span>
              <div className="piles-cta-copy">
                <strong>Don&apos;t let piles hold you back any longer.</strong>
                <span>
                  Book your consultation now and rediscover the joy of a pain-free life!
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="piles-btn-group piles-left-anim">
              <button
                type="button"
                className="piles-book-btn"
                onClick={() => navigate('/contact-us')}
              >
                <img
                  src="/renu-assets/consult/icon-book-calendar.svg"
                  alt=""
                  aria-hidden="true"
                  className="piles-btn-cal"
                />
                <span>Book Appointment</span>
                <ArrowRight size={17} strokeWidth={2.4} />
              </button>

              <a href={CLINIC_INFO.phone1Href} className="piles-call-btn">
                <Phone size={17} />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Right Column: Original Supplied Piles Treatment Visual */}
          <div className="piles-right-col piles-patient-reveal">
            <img
              src="/renu-assets/piles-right-visual.jpg"
              alt="Advanced Laser Piles Treatment by Dr. Renu Pimpale"
              className="piles-right-visual-img"
            />
          </div>
        </div>
      </div>

      {/* Bottom purple-pink wave */}
      <img
        src="/renu-assets/consult/bottom-wave.svg"
        alt=""
        aria-hidden="true"
        className="piles-bottom-wave"
      />
    </section>
  );
}
