import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  ArrowRight,
  Award,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Gauge,
  HeartHandshake,
  Play,
  Scissors,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
  X,
} from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import {
  ABOUT_DATA,
  CLINIC_INFO,
  HERO_BENEFITS,
  HERO_STATS,
  TESTIMONIALS,
} from '../../data/siteData';
import { CONDITIONS_LIST, PROCEDURES_LIST } from '../../data/servicesData';
import ConsultationSection from '../../components/ConsultationSection';
import LaparoscopicProceduresSection from '../../components/LaparoscopicProceduresSection';
import PilesTreatmentSection from '../../components/PilesTreatmentSection';
import RoboticSurgerySection from '../../components/RoboticSurgerySection';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const BENEFIT_ICONS = {
  minimally: Scissors,
  recovery: Gauge,
  incisions: ShieldCheck,
  discomfort: Activity,
  care: HeartHandshake,
};

export default function Home() {
  const { navigate } = useRouter();
  const rootRef = useRef(null);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);

  const homeConditions = CONDITIONS_LIST.filter((c) => c.featuredHome);
  const homeProcedures = PROCEDURES_LIST.filter((p) => p.featuredHome);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.home-hero-anim', {
        y: 20,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.renu-mini-card', {
        y: 22,
        duration: 0.55,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.renu-six-grid',
          start: 'top 88%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const prevReview = () =>
    setReviewIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextReview = () => setReviewIdx((i) => (i + 1) % TESTIMONIALS.length);
  const currentReview = TESTIMONIALS[reviewIdx];

  return (
    <div ref={rootRef} className="home-page">
      {/* 1. HERO SECTION */}
      <section className="renu-hero">
        <img
          src="/renu-assets/hero-ot-bg.png"
          alt=""
          className="renu-hero-ot-bg"
          aria-hidden="true"
        />
        <img
          src="/renu-assets/neon-colon-art.png"
          alt=""
          className="renu-hero-colon-glow"
          aria-hidden="true"
        />
        <div className="renu-hero-wave-left" aria-hidden="true" />

        <div className="renu-container">
          <div className="renu-hero-grid">
            {/* Left: Original Dr. Renu Pimpale Portrait */}
            <div className="renu-hero-photo-col home-hero-anim">
              <img
                src={CLINIC_INFO.heroPhoto}
                alt="Dr. Renu Pimpale - Consultant General & Laparoscopic Surgeon"
                className="renu-hero-doctor-img"
              />
            </div>

            {/* Center: Typography, Qualifications & CTAs */}
            <div className="renu-hero-center-col">
              <div className="renu-hero-name-wrap home-hero-anim">
                <h1 className="renu-hero-name">
                  {CLINIC_INFO.doctorName}
                </h1>
                <svg
                  className="renu-hero-swoosh"
                  viewBox="0 0 320 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10C78 2 195 1 316 8"
                    stroke="url(#swooshGrad)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="swooshGrad" x1="4" y1="8" x2="316" y2="8" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#631683" />
                      <stop offset="0.55" stopColor="#b52182" />
                      <stop offset="1" stopColor="#e27bc2" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="renu-hero-role-pill home-hero-anim">
                CONSULTANT GENERAL &amp; LAPAROSCOPIC SURGEON
              </div>

              <div className="renu-hero-tagline home-hero-anim">
                <em>Expert Surgical Care with</em>
                <strong>Precision, Safety &amp; Compassion</strong>
              </div>

              <ul className="renu-hero-creds home-hero-anim">
                <li>
                  <span className="renu-cred-check"><Check size={11} strokeWidth={3} /></span>
                  <span>MBBS, MS – General Surgery</span>
                </li>
                <li>
                  <span className="renu-cred-check"><Check size={11} strokeWidth={3} /></span>
                  <span>FMAS (MUHS) (Fellowship in Minimal Access Surgery)</span>
                </li>
                <li>
                  <span className="renu-cred-check"><Check size={11} strokeWidth={3} /></span>
                  <span>FIAGES (Fellowship of Indian Association Gastrointestinal Endo Surgeons)</span>
                </li>
                <li>
                  <span className="renu-cred-check"><Check size={11} strokeWidth={3} /></span>
                  <span>Proctologist &amp; Colorectal Surgeon</span>
                </li>
              </ul>

              <div className="renu-hero-btns home-hero-anim">
                <button
                  type="button"
                  className="renu-pill-btn"
                  onClick={() => navigate('/contact-us')}
                >
                  <CalendarDays size={16} />
                  <span>Book Appointment</span>
                  <ArrowRight size={15} />
                </button>

                <button
                  type="button"
                  className="renu-outline-btn"
                  onClick={() => navigate('/procedures')}
                >
                  <Play size={14} />
                  <span>Explore Procedures</span>
                </button>
              </div>
            </div>

            {/* Right: Glassmorphic Stats Card */}
            <div className="renu-hero-stats-col home-hero-anim">
              <div className="renu-stats-glass">
                {HERO_STATS.map((st, idx) => (
                  <div key={st.id} className={`renu-stat-box ${idx !== 1 ? 'has-laurel' : ''}`}>
                    <div className="renu-stat-icon">
                      {st.iconType === 'award' && <Award size={26} />}
                      {st.iconType === 'users' && <Users size={26} />}
                      {st.iconType === 'surgery' && <Stethoscope size={26} />}
                    </div>
                    <div className="renu-stat-num">{st.value}</div>
                    <div className="renu-stat-lbl">{st.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FIVE BENEFITS STRIP */}
      <section className="renu-benefits-strip" aria-label="Surgical Care Benefits">
        <div className="renu-container">
          <div className="renu-benefits-grid">
            {HERO_BENEFITS.map((b) => {
              const Icon = BENEFIT_ICONS[b.id];
              return (
                <div key={b.id} className="renu-benefit-item">
                  <div className="renu-benefit-circle">
                    <Icon size={20} strokeWidth={1.9} />
                  </div>
                  <div className="renu-benefit-text">{b.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CONDITIONS TREATED (6-CARD ROW) */}
      <section className="renu-home-section">
        <div className="renu-container">
          <div className="renu-flanked-title">
            <h2>Conditions Treated</h2>
          </div>

          <div className="renu-six-grid">
            {homeConditions.map((cond) => (
              <button
                key={cond.slug}
                type="button"
                className="renu-mini-card"
                onClick={() => navigate(cond.path)}
              >
                <img
                  src={cond.image}
                  alt={cond.title}
                  className="renu-mini-thumb-circle"
                />
                <span className="renu-mini-title">{cond.homeTitle || cond.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LAPAROSCOPIC PROCEDURES (6-CARD ROW) */}
      <section className="renu-home-section">
        <div className="renu-container">
          <div className="renu-flanked-title">
            <h2>Laparoscopic Procedures</h2>
          </div>

          <div className="renu-six-grid">
            {homeProcedures.map((proc) => (
              <button
                key={proc.slug}
                type="button"
                className="renu-mini-card"
                onClick={() => navigate(proc.path)}
              >
                <img
                  src={proc.image}
                  alt={proc.title}
                  className="renu-mini-thumb-rect"
                />
                <span className="renu-mini-title">{proc.homeTitle || proc.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXPERT SURGICAL CARE FOR WOMEN (CONSULTATION SECTION) */}
      <ConsultationSection />

      {/* 6. LAPAROSCOPIC PROCEDURES SYMMETRICAL SHOWCASE */}
      <LaparoscopicProceduresSection />

      {/* 7. LASER PILES TREATMENT SECTION */}
      <PilesTreatmentSection />

      {/* 8. BOTTOM 3-COLUMN SHOWCASE (ABOUT + VIDEO + TESTIMONIALS) */}
      <section className="renu-bottom-showcase">
        <div className="renu-container">
          <div className="renu-showcase-grid">
            {/* Left: About Dr. Renu Pimpale */}
            <div className="renu-home-about-box">
              <div className="renu-about-photo-frame">
                <img
                  src={CLINIC_INFO.aboutPhoto}
                  alt="Dr. Renu Pimpale at her consultation desk"
                />
              </div>
              <div className="renu-home-about-copy">
                <h3>About Dr. Renu Pimpale</h3>
                <ul className="renu-home-about-creds">
                  {ABOUT_DATA.credentials.slice(0, 5).map((cred) => (
                    <li key={cred}>
                      <span className="renu-cred-check" style={{ width: 15, height: 15 }}>
                        <Check size={9} strokeWidth={3} />
                      </span>
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
                <p className="renu-home-about-desc">
                  Dr. Renu Pimpale is a highly skilled and accomplished surgeon specializing in general surgery and minimal access procedures such as gallstones, appendicitis, hernia and more.
                </p>
                <button
                  type="button"
                  className="renu-pill-btn"
                  style={{ padding: '8px 18px', fontSize: 13 }}
                  onClick={() => navigate('/about-us')}
                >
                  <span>Know More</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Center: Minimally Invasive Laparoscopic Surgery Video Card */}
            <div
              className="renu-video-card"
              role="button"
              tabIndex={0}
              onClick={() => setVideoOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setVideoOpen(true);
                }
              }}
            >
              <img
                src="/renu-assets/video-laparoscopy.png"
                alt="Minimally Invasive Laparoscopic Surgery"
              />
              <div className="renu-video-overlay">
                <div className="renu-video-play">
                  <Play size={24} fill="currentColor" />
                </div>
                <div className="renu-video-caption">
                  <Stethoscope size={20} />
                  <span>
                    Minimally Invasive
                    <br />
                    Laparoscopic Surgery
                  </span>
                </div>
              </div>
            </div>

            {/* Right: What Our Patients Say */}
            <div className="renu-home-testimonials">
              <div className="renu-home-test-heading">
                <h3>What Our Patients Say</h3>
              </div>

              <div className="renu-test-carousel">
                <button
                  type="button"
                  className="renu-test-arrow"
                  onClick={prevReview}
                  aria-label="Previous review"
                >
                  <ChevronLeft size={16} />
                </button>

                <div className="renu-test-card">
                  <span className="renu-test-quote-corner" aria-hidden="true">
                    “
                  </span>
                  <div className="renu-test-card-row">
                    <div className="renu-google-g" aria-hidden="true">
                      G
                    </div>
                    <div>
                      <div className="renu-test-stars" aria-label="5 stars">
                        {Array.from({ length: currentReview.rating }).map((_, idx) => (
                          <Star key={idx} size={14} fill="#f5b301" stroke="#f5b301" />
                        ))}
                      </div>
                      <p className="renu-test-quote">{currentReview.quote}</p>
                      <div className="renu-test-name">{currentReview.name}.</div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="renu-test-arrow"
                  onClick={nextReview}
                  aria-label="Next review"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="renu-test-dots">
                {TESTIMONIALS.slice(0, 4).map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`Review ${idx + 1}`}
                    className={`renu-test-dot ${reviewIdx % 4 === idx ? 'is-active' : ''}`}
                    onClick={() => setReviewIdx(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. ROBOTIC-ASSISTED SURGERY SECTION */}
      <RoboticSurgerySection />

      {/* Laparoscopic Surgery Preview Modal */}
      {videoOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1100,
            background: 'rgba(30, 5, 45, 0.76)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
          onClick={() => setVideoOpen(false)}
        >
          <div
            style={{
              position: 'relative',
              maxWidth: 620,
              width: '100%',
              background: '#fff',
              borderRadius: 22,
              padding: 28,
              border: '2px solid #d4379b',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setVideoOpen(false)}
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: '#f6effb',
                color: '#480c63',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={18} />
            </button>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: '#480c63', marginBottom: 12 }}>
              Minimally Invasive Laparoscopic Surgery
            </h3>
            <img
              src="/renu-assets/video-laparoscopy.png"
              alt="Laparoscopic Surgery"
              style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: 14, marginBottom: 14 }}
            />
            <p style={{ fontSize: 14.5, color: '#594466', lineHeight: 1.65, marginBottom: 18 }}>
              Dr. Renu Pimpale performs precision keyhole surgeries including Laparoscopic Cholecystectomy, Appendicectomy, Hernia Repair, Fundoplication, Splenectomy, and Hemicolectomy for faster recovery and smaller incisions.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="renu-pill-btn"
                onClick={() => {
                  setVideoOpen(false);
                  navigate('/procedures');
                }}
              >
                <span>Explore All Procedures</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="renu-outline-btn"
                onClick={() => {
                  setVideoOpen(false);
                  navigate('/contact-us');
                }}
              >
                <span>Book Appointment</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
