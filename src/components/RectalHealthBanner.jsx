import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import './RectalHealthBanner.css';

gsap.registerPlugin(ScrollTrigger);

const RECTAL_SERVICES = [
  {
    slug: 'hemorrhoids-piles',
    path: '/services/hemorrhoids-piles',
    icon: '/renu-assets/laparoscopy/icon-colon.svg',
    label: 'Piles\n(Hemorrhoids)',
    alt: 'Piles hemorrhoids icon',
  },
  {
    slug: 'anal-fissure',
    path: '/services/anal-fissure',
    icon: '/renu-assets/rectal/icon-fissure.svg',
    label: 'Fissure\nManagement',
    alt: 'Fissure management icon',
  },
  {
    slug: 'anal-fistula',
    path: '/services/anal-fistula',
    icon: '/renu-assets/rectal/icon-fistula.svg',
    label: 'Fistula\nTreatment',
    alt: 'Fistula treatment icon',
  },
  {
    slug: 'anorectal-surgeries',
    path: '/anorectal-surgeries',
    icon: '/renu-assets/laparoscopy/icon-colon.svg',
    label: 'Colorectal\nCare',
    alt: 'Colorectal care icon',
  },
];

export default function RectalHealthBanner() {
  const { navigate } = useRouter();
  const bannerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !bannerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.rectal-left-anim', {
        y: 18,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: bannerRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('.rectal-doctor-circle', {
        scale: 0.9,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: bannerRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={bannerRef}
      className="rectal-banner"
      aria-label="Colorectal & General Surgery Care"
    >
      {/* Sweeping Right Purple-Magenta Background Shape */}
      <div className="rectal-right-curve-bg" aria-hidden="true" />

      {/* Subtle Faded Colon Anatomy Background */}
      <img
        src="/renu-assets/proc-hemicolectomy.png"
        alt=""
        aria-hidden="true"
        className="rectal-bg-colon"
      />

      <div className="renu-container rectal-container">
        <div className="rectal-grid">
          {/* Left Column */}
          <div className="rectal-left-col">
            <div className="rectal-eyebrow rectal-left-anim">
              <span className="rectal-eyebrow-line" aria-hidden="true" />
              <span className="rectal-eyebrow-pill">
                Colorectal &amp; General Surgery Care
              </span>
              <span className="rectal-eyebrow-line is-right" aria-hidden="true" />
            </div>

            <div className="rectal-heading-wrap rectal-left-anim">
              <h2 className="rectal-heading">
                Prioritize Your
                <span>Rectal Health!</span>
              </h2>
              <svg
                className="rectal-heading-swoosh"
                viewBox="0 0 360 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8C95 2 225 2 356 9"
                  stroke="url(#rectalSwoosh)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="rectalSwoosh" x1="2" y1="6" x2="356" y2="6" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#390B59" />
                    <stop offset="0.55" stopColor="#D82BCB" />
                    <stop offset="1" stopColor="#FCE8FC" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <p className="rectal-subtitle rectal-left-anim">
              Take proactive steps towards your
              <br />
              Health &amp; wellness today with{' '}
              <strong>Dr. Renu Pimpale.</strong>
            </p>

            {/* 4 Horizontal Service Icons */}
            <div className="rectal-services-row rectal-left-anim">
              {RECTAL_SERVICES.map((srv) => (
                <button
                  key={srv.slug}
                  type="button"
                  className="rectal-service-item"
                  onClick={() => navigate(srv.path)}
                >
                  <div className="rectal-service-circle">
                    <img src={srv.icon} alt={srv.alt} />
                  </div>
                  <span className="rectal-service-label">{srv.label}</span>
                </button>
              ))}
            </div>

            <div className="rectal-btn-wrap rectal-left-anim">
              <button
                type="button"
                className="rectal-book-btn"
                onClick={() => navigate('/contact-us')}
              >
                <img
                  src="/renu-assets/consult/icon-book-calendar.svg"
                  alt=""
                  aria-hidden="true"
                  className="rectal-btn-cal"
                />
                <span>Book Appointment Now</span>
                <ArrowRight size={17} strokeWidth={2.4} />
              </button>
            </div>
          </div>

          {/* Right Column: Anorectal Inset + Circular Original Dr. Renu Photo + Floating Badge */}
          <div className="rectal-right-col">
            <div className="rectal-inset-circle">
              <img
                src="/renu-assets/anorectal-piles.jpg"
                alt="Anorectal anatomy illustration"
              />
            </div>

            <div className="rectal-doctor-circle">
              <img
                src="/renu-assets/dr-renu-rectal-circle.jpg"
                alt="Dr. Renu Pimpale - Laparoscopic & General Surgeon"
              />
            </div>

            <div className="rectal-doctor-badge">
              <div className="rectal-badge-icon-ring">
                <img
                  src="/renu-assets/rectal/icon-stethoscope-badge.svg"
                  alt="Stethoscope icon"
                />
              </div>
              <div className="rectal-badge-copy">
                <strong>Dr. Renu Pimpale</strong>
                <span>
                  Laparoscopic &amp;
                  <br />
                  General Surgeon
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <img
        src="/renu-assets/consult/bottom-wave.svg"
        alt=""
        aria-hidden="true"
        className="rectal-bottom-wave"
      />
    </section>
  );
}
