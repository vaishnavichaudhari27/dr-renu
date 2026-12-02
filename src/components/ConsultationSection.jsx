import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import './ConsultationSection.css';

gsap.registerPlugin(ScrollTrigger);

const CONSULT_BENEFITS = [
  {
    id: 'minimally-invasive',
    icon: '/renu-assets/consult/icon-laparoscopic.svg',
    label: 'Minimally\nInvasive Surgery',
    alt: 'Laparoscopic surgical instrument icon',
  },
  {
    id: 'faster-recovery',
    icon: '/renu-assets/consult/icon-recovery.svg',
    label: 'Faster\nRecovery',
    alt: 'Faster recovery stopwatch icon',
  },
  {
    id: 'smaller-scars',
    icon: '/renu-assets/consult/icon-scars.svg',
    label: 'Smaller\nScars',
    alt: 'Smaller scars medical bandage icon',
  },
  {
    id: 'safe-care',
    icon: '/renu-assets/consult/icon-shield.svg',
    label: 'Safe &\nReliable Care',
    alt: 'Safe and reliable care shield icon',
  },
];

export default function ConsultationSection() {
  const { navigate } = useRouter();
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.consult-photo-reveal', {
        x: -24,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.consult-text-stagger', {
        y: 18,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.consult-right-col',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.consult-benefit-card', {
        y: 16,
        duration: 0.5,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.consult-benefits-row',
          start: 'top 90%',
          once: true,
        },
      });

      gsap.to('.consult-float-light', {
        y: 6,
        duration: 3.2,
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
      className="consult-section-wrap"
      aria-label="Expert Surgical Care for Women"
    >
      <div className="renu-container">
        <div className="consult-card">
          {/* Top-right decorative OT surgical light */}
          <img
            src="/renu-assets/consult/ot-surgical-light.svg"
            alt=""
            aria-hidden="true"
            className="consult-float-light"
          />

          {/* Bottom-right decorative laparoscopic instruments */}
          <img
            src="/renu-assets/consult/laparoscopic-instruments-deco.svg"
            alt=""
            aria-hidden="true"
            className="consult-deco-instruments"
          />

          {/* Main 2-column consultation layout */}
          <div className="consult-main-grid">
            {/* Left Column: Original Dr. Renu consultation photo + curved border + floating badge */}
            <div className="consult-left-col consult-photo-reveal">
              <div className="consult-photo-frame">
                <img
                  src="/renu-assets/dr-renu-consult.jpg"
                  alt="Dr. Renu Pimpale consulting with a patient"
                  className="consult-doctor-photo"
                />
                <img
                  src="/renu-assets/consult/curved-divider.svg"
                  alt=""
                  aria-hidden="true"
                  className="consult-curved-divider"
                />
              </div>

              <div className="consult-profile-badge">
                <div className="consult-badge-icon-ring">
                  <img
                    src="/renu-assets/consult/icon-doctor-badge.svg"
                    alt="Doctor profile icon"
                  />
                </div>
                <div className="consult-badge-text">
                  <strong>Dr. Renu Pimpale</strong>
                  <span>
                    Consultant General &amp;
                    <br />
                    Laparoscopic Surgeon
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Eyebrow, Paragraphs with highlighted keywords, CTA */}
            <div className="consult-right-col">
              <div className="consult-eyebrow consult-text-stagger">
                <span className="consult-eyebrow-line" aria-hidden="true" />
                <span>Expert Surgical Care for Women</span>
              </div>

              <p className="consult-para consult-text-stagger">
                For women in Pune seeking the expertise of a{' '}
                <strong className="consult-kw">female surgeon, Dr. Renu Pimpale</strong>{' '}
                offers advanced{' '}
                <strong className="consult-kw">minimally invasive surgery</strong>{' '}
                options. A minimally invasive surgery, also known as keyhole surgery,
                utilizes specialized tools and techniques to perform procedures with
                smaller incisions compared to traditional surgery.
              </p>

              <p className="consult-para consult-text-stagger">
                Dr. Renu Pimpale specializes in keyhole surgery for conditions such as{' '}
                <strong className="consult-kw">gallstones</strong>,{' '}
                <strong className="consult-kw">appendicitis</strong>,{' '}
                <strong className="consult-kw">hernia repair</strong>,{' '}
                <strong className="consult-kw">fissure/piles/fistula/pilonidal sinus</strong>{' '}
                management, and{' '}
                <strong className="consult-kw">breast lump</strong>{' '}
                evaluation and surgical solutions.
              </p>

              <p className="consult-para consult-text-stagger">
                This approach allows for faster recovery, smaller scars, and reduced
                post-operative discomfort. With Dr. Pimpale&apos;s expertise, patients can
                undergo these procedures with confidence and peace of mind.
              </p>

              <div className="consult-cta-heading consult-text-stagger">
                <span className="consult-heading-bar" aria-hidden="true" />
                <h2>Consult Dr. Renu Pimpale Today!</h2>
              </div>

              <div className="consult-btn-row consult-text-stagger">
                <button
                  type="button"
                  className="consult-book-btn"
                  onClick={() => navigate('/contact-us')}
                >
                  <img
                    src="/renu-assets/consult/icon-book-calendar.svg"
                    alt=""
                    aria-hidden="true"
                    className="consult-btn-cal"
                  />
                  <span>Book Appointment</span>
                  <ArrowRight size={18} strokeWidth={2.4} />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom 4 evenly spaced benefit items */}
          <div className="consult-benefits-row">
            {CONSULT_BENEFITS.map((item) => (
              <div key={item.id} className="consult-benefit-card">
                <div className="consult-benefit-circle">
                  <img src={item.icon} alt={item.alt} />
                </div>
                <span className="consult-benefit-label">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Bottom purple-pink wave decoration */}
          <img
            src="/renu-assets/consult/bottom-wave.svg"
            alt=""
            aria-hidden="true"
            className="consult-bottom-wave"
          />
        </div>
      </div>
    </section>
  );
}
