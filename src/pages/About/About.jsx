import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  BookOpen,
  CalendarDays,
  Check,
  FileText,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { ABOUT_DATA, CLINIC_INFO } from '../../data/siteData';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const { navigate } = useRouter();
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 22,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      gsap.from('.qual-card, .accomplish-card, .workshop-item', {
        y: 20,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.qual-grid',
          start: 'top 88%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="about-page">
      <section className="inner-hero">
        <div className="renu-container inner-hero-content">
          <div className="inner-breadcrumb">
            <button type="button" onClick={() => navigate('/')}>Home</button>
            <span>/</span>
            <span>About Us</span>
          </div>
          <h1>{CLINIC_INFO.doctorName}</h1>
          <p>
            {CLINIC_INFO.qualificationsShort} — {CLINIC_INFO.designation} &amp; {CLINIC_INFO.subDesignation}
          </p>
        </div>
      </section>

      <section className="about-bio-section">
        <div className="renu-container about-bio-grid">
          <div className="about-portrait-card about-reveal">
            <img
              src={CLINIC_INFO.aboutPhoto}
              alt="Dr. Renu Pimpale - Consultant General & Laparoscopic Surgeon"
            />
            <div className="about-portrait-caption">
              <h3>{CLINIC_INFO.doctorName}</h3>
              <p>{CLINIC_INFO.designation}</p>
            </div>
          </div>

          <div className="about-bio-copy about-reveal">
            <h2>Experienced Female General &amp; Laparoscopic Surgeon in Pune</h2>
            {ABOUT_DATA.bioParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            <div className="about-creds-grid">
              {ABOUT_DATA.credentials.map((c) => (
                <div key={c} className="about-cred-pill">
                  <Check size={16} color="#a81c79" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{c}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="renu-pill-btn"
              onClick={() => navigate('/contact-us')}
            >
              <CalendarDays size={16} />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      </section>

      <section className="about-section-band">
        <div className="renu-container">
          <h2 className="about-section-heading">
            <GraduationCap size={26} color="#a81c79" />
            <span>Medical Qualifications</span>
          </h2>
          <div className="qual-grid">
            {ABOUT_DATA.qualifications.map((q) => (
              <div key={q.degree} className="qual-card">
                <span className="qual-degree">{q.degree}</span>
                <p className="qual-inst">{q.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section-band">
        <div className="renu-container">
          <h2 className="about-section-heading">
            <Award size={26} color="#a81c79" />
            <span>Professional Accomplishments</span>
          </h2>

          <div className="accomplish-grid">
            <div className="accomplish-card">
              <h3>
                <BookOpen size={20} color="#a81c79" />
                <span>Thesis &amp; Research Publications</span>
              </h3>
              <div className="pub-item">
                <strong>Thesis:</strong> {ABOUT_DATA.thesis}
              </div>
              {ABOUT_DATA.publications.map((pub, idx) => (
                <div key={idx} className="pub-item">
                  <div><strong>{pub.title}</strong></div>
                  <div style={{ color: '#594466', marginTop: 4 }}>{pub.authors}</div>
                  <div style={{ color: '#631683', fontWeight: 600, marginTop: 4 }}>{pub.journal}</div>
                </div>
              ))}
            </div>

            <div className="accomplish-card">
              <h3>
                <FileText size={20} color="#a81c79" />
                <span>Poster, Paper &amp; Case Presentations</span>
              </h3>
              {ABOUT_DATA.presentations.map((pres, idx) => (
                <div key={idx} className="pub-item">
                  <div>
                    <strong>{pres.type}:</strong> {pres.title}
                    {pres.award && <span className="award-badge">{pres.award}</span>}
                  </div>
                  <div style={{ color: '#594466', marginTop: 4 }}>{pres.event}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="about-section-band">
        <div className="renu-container">
          <h2 className="about-section-heading">
            <Sparkles size={24} color="#a81c79" />
            <span>Workshops &amp; Surgical Training Attended</span>
          </h2>
          <ul className="workshop-list">
            {ABOUT_DATA.workshops.map((w, idx) => (
              <li key={idx} className="workshop-item">
                <Check size={16} color="#a81c79" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
