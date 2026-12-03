import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  ArrowRight,
  Bandage,
  CalendarDays,
  ShieldCheck,
  Stethoscope,
  Target,
} from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import './RoboticSurgerySection.css';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  {
    id: 'precision',
    title: 'Enhanced Precision',
    Icon: Target,
  },
  {
    id: 'minimally-invasive',
    title: 'Minimally Invasive Approach',
    Icon: Bandage,
  },
  {
    id: 'personalized',
    title: 'Personalized Surgical Care',
    Icon: ShieldCheck,
  },
];

const CATEGORIES = [
  {
    id: 'laparoscopic',
    title: 'Robotic-Assisted Laparoscopic Surgery',
    Icon: Activity,
  },
  {
    id: 'general',
    title: 'Robotic-Assisted General Surgery',
    Icon: Stethoscope,
  },
];

export default function RoboticSurgerySection() {
  const { navigate } = useRouter();
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.robo-home-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.robo-home-visual-col', {
        x: 24,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="robo-home-section"
      aria-labelledby="robo-home-heading"
    >
      {/* Decorative magenta bottom wave */}
      <svg
        className="robo-home-wave"
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 90C280 28 540 112 860 66C1140 26 1310 62 1440 34V120H0V90Z"
          fill="url(#roboWaveGrad)"
        />
        <defs>
          <linearGradient id="roboWaveGrad" x1="0" y1="70" x2="1440" y2="70" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f4eaff" stopOpacity="0.85" />
            <stop offset="0.45" stopColor="#e91e63" stopOpacity="0.22" />
            <stop offset="1" stopColor="#7b1fa2" stopOpacity="0.28" />
          </linearGradient>
        </defs>
      </svg>

      <div className="renu-container">
        <div className="robo-home-card">
          {/* LEFT SIDE */}
          <div className="robo-home-content">
            <div className="robo-home-badge robo-home-stagger">
              <span className="robo-home-badge-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" />
                  <path d="M5 20h7" />
                  <path d="M8 20v-4l4-5 4 3 3-4" />
                  <circle cx="19" cy="10" r="2" />
                  <circle cx="12" cy="11" r="1.5" />
                </svg>
              </span>
              <span>ADVANCED SURGICAL CARE</span>
            </div>

            <div className="robo-home-title-wrap robo-home-stagger">
              <h2 id="robo-home-heading" className="robo-home-title">
                Robotic-Assisted Surgery
              </h2>
              <svg
                className="robo-home-swoosh"
                viewBox="0 0 260 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 8.5C72 2.5 168 1.5 257 7"
                  stroke="url(#roboSwoosh)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="roboSwoosh" x1="3" y1="6" x2="257" y2="6" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#5a0a8a" />
                    <stop offset="0.55" stopColor="#e91e63" />
                    <stop offset="1" stopColor="#e91e63" stopOpacity="0.15" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <p className="robo-home-subtitle robo-home-stagger">
              Precision, Innovation &amp; Advanced Surgical Care.
            </p>

            <p className="robo-home-desc robo-home-stagger">
              Discover modern robotic-assisted surgical approaches for selected laparoscopic and general surgical procedures, combining advanced technology with surgical expertise and personalized patient care.
            </p>

            <div className="robo-home-highlights robo-home-stagger">
              {HIGHLIGHTS.map(({ id, title, Icon }) => (
                <div key={id} className="robo-home-highlight-item">
                  <span className="robo-home-highlight-icon">
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <span className="robo-home-highlight-label">{title}</span>
                </div>
              ))}
            </div>

            <div className="robo-home-cta-row robo-home-stagger">
              <button
                type="button"
                className="robo-home-cta-btn"
                onClick={() => navigate('/robotic-assisted-surgery/')}
              >
                <CalendarDays size={16} />
                <span>Explore Robotic Surgery</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="robo-home-visual-col">
            <div className="robo-home-image-frame">
              <img
                src="/renu-assets/robotic-or-hero.jpg"
                alt="Robotic-assisted surgical system in a modern hospital operating room"
                className="robo-home-image"
                loading="lazy"
              />
              <div className="robo-home-image-glow" aria-hidden="true" />
            </div>

            <div className="robo-home-categories-dock">
              {CATEGORIES.map(({ id, title, Icon }) => (
                <button
                  key={id}
                  type="button"
                  className="robo-home-cat-item"
                  onClick={() => navigate('/robotic-assisted-surgery/')}
                >
                  <span className="robo-home-cat-icon">
                    <Icon size={21} strokeWidth={1.9} />
                  </span>
                  <span className="robo-home-cat-title">{title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
