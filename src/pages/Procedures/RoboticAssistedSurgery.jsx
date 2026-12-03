import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  ArrowRight,
  Bandage,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Cpu,
  Eye,
  HeartPulse,
  Maximize2,
  Move,
  Phone,
  ShieldCheck,
  Sliders,
  Sparkles,
  Stethoscope,
  Target,
  UserCheck,
} from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { CLINIC_INFO } from '../../data/siteData';
import './RoboticAssistedSurgery.css';

gsap.registerPlugin(ScrollTrigger);

const HERO_HIGHLIGHTS = [
  { id: 'precision', label: 'Enhanced Precision', Icon: Target },
  { id: 'minimally-invasive', label: 'Minimally Invasive Approach', Icon: Bandage },
  { id: 'personalized', label: 'Personalized Surgical Care', Icon: ShieldCheck },
];

const BENEFITS = [
  {
    id: 'control',
    title: 'Enhanced Instrument Control',
    desc: 'Robotic-assisted platforms translate the surgeon’s hand movements into steady, precise micro-movements at the surgical site.',
    Icon: Sliders,
  },
  {
    id: 'visualization',
    title: 'High-Definition 3D Visualization (where supported)',
    desc: 'Magnified, high-definition optical views help the surgical team examine delicate anatomical structures clearly during the procedure.',
    Icon: Eye,
  },
  {
    id: 'maneuverability',
    title: 'Improved Instrument Maneuverability',
    desc: 'Articulated wristed instruments are designed to navigate confined anatomical spaces with refined range of motion.',
    Icon: Move,
  },
  {
    id: 'incisions',
    title: 'Smaller Incisions (in selected procedures)',
    desc: 'Like other minimally invasive techniques, robotic-assisted approaches may utilize small keyhole incisions when clinically appropriate.',
    Icon: Maximize2,
  },
  {
    id: 'recovery',
    title: 'Potential Recovery Benefits',
    desc: 'Minimally invasive surgical access may support reduced tissue trauma and a comfortable post-operative recovery, depending on individual health.',
    Icon: HeartPulse,
  },
  {
    id: 'planning',
    title: 'Personalized Surgical Planning',
    desc: 'Every procedure is planned around the patient’s specific diagnosis, imaging findings, and overall medical evaluation.',
    Icon: ClipboardCheck,
  },
];

const TIMELINE_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    desc: 'Meet with Dr. Renu Pimpale to discuss your symptoms, medical history, and surgical concerns in a supportive clinical setting.',
    Icon: Stethoscope,
  },
  {
    step: '02',
    title: 'Medical Evaluation and Surgical Planning',
    desc: 'Complete diagnostic imaging and clinical assessments to determine whether a robotic-assisted, laparoscopic, or open approach is most suitable.',
    Icon: Compass,
  },
  {
    step: '03',
    title: 'Robotic-Assisted Surgical Procedure',
    desc: 'Your surgeon performs the procedure from the surgical console, guiding every instrument movement with continuous clinical oversight.',
    Icon: Cpu,
  },
  {
    step: '04',
    title: 'Post-Surgical Care and Follow-Up',
    desc: 'Structured post-operative monitoring, recovery guidance, and scheduled follow-up visits tailored to your healing progress.',
    Icon: UserCheck,
  },
];

const FAQS = [
  {
    q: 'What is robotic-assisted surgery?',
    a: 'Robotic-assisted surgery is a minimally invasive surgical technique in which a qualified surgeon uses a specialized robotic system and control console to guide surgical instruments with enhanced precision and visualization during selected procedures.',
  },
  {
    q: 'Is robotic surgery performed independently by a robot?',
    a: 'No. The robotic system never operates independently or makes decisions on its own. Your surgeon remains in complete control of the instruments and every step of the operation from start to finish.',
  },
  {
    q: 'What is the difference between laparoscopic and robotic-assisted surgery?',
    a: 'Both are minimally invasive approaches using small incisions. In standard laparoscopy, the surgeon holds rigid instruments directly while viewing a 2D monitor. In robotic-assisted surgery, the surgeon sits at a console controlling articulated instruments with magnified visualization where supported.',
  },
  {
    q: 'Is robotic-assisted surgery suitable for everyone?',
    a: 'Not every patient or condition requires or is suited for robotic-assisted surgery. Suitability depends on your specific diagnosis, anatomy, medical history, and clinical evaluation by your surgeon.',
  },
  {
    q: 'Does robotic-assisted surgery guarantee faster recovery?',
    a: 'No surgical approach can guarantee a specific recovery timeline. While minimally invasive techniques may support reduced tissue trauma in selected cases, recovery depends on the type of procedure, overall health, and post-operative care.',
  },
  {
    q: 'How can I know whether robotic-assisted surgery is suitable for me?',
    a: 'The best way is to schedule an in-person consultation with Dr. Renu Pimpale. After reviewing your reports, imaging, and health status, she will explain all appropriate surgical options and recommend the safest approach for you.',
  },
];

export default function RoboticAssistedSurgery() {
  const { navigate } = useRouter();
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.robo-hero-anim', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray('.robo-reveal').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.from('.robo-benefit-card', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.robo-benefits-grid',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.robo-step-card', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.robo-timeline-grid',
          start: 'top 86%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const physicianSchema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: CLINIC_INFO.doctorName,
    description:
      'Consultant General & Laparoscopic Surgeon offering evaluation for robotic-assisted laparoscopic and general surgical approaches.',
    medicalSpecialty: 'Surgery',
    email: CLINIC_INFO.email,
    telephone: CLINIC_INFO.phone1,
    url: 'https://dr-renu.vercel.app/robotic-assisted-surgery/',
  };

  return (
    <div ref={pageRef} className="robo-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianSchema) }}
      />

      {/* SECTION 1 – PAGE HERO */}
      <section className="robo-hero">
        <svg
          className="robo-hero-wave"
          viewBox="0 0 1440 130"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 95C290 30 590 120 920 62C1180 18 1330 56 1440 28V130H0V95Z"
            fill="url(#roboPageHeroWave)"
          />
          <defs>
            <linearGradient id="roboPageHeroWave" x1="0" y1="65" x2="1440" y2="65" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f4eaff" stopOpacity="0.9" />
              <stop offset="0.5" stopColor="#e91e63" stopOpacity="0.18" />
              <stop offset="1" stopColor="#7b1fa2" stopOpacity="0.22" />
            </linearGradient>
          </defs>
        </svg>

        <div className="renu-container">
          <nav className="robo-breadcrumb robo-hero-anim" aria-label="Breadcrumb">
            <button type="button" onClick={() => navigate('/')}>
              Home
            </button>
            <ChevronRight size={14} aria-hidden="true" />
            <button type="button" onClick={() => navigate('/procedures')}>
              Procedures
            </button>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Robotic-Assisted Surgery</span>
          </nav>

          <div className="robo-hero-grid">
            <div className="robo-hero-left">
              <div className="robo-pill-label robo-hero-anim">
                <Cpu size={15} />
                <span>ADVANCED SURGICAL CARE</span>
              </div>

              <div className="robo-hero-h1-wrap robo-hero-anim">
                <h1 className="robo-hero-h1">Robotic-Assisted Surgery</h1>
                <svg
                  className="robo-hero-swoosh"
                  viewBox="0 0 280 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8.5C78 2.5 182 1.5 277 7"
                    stroke="url(#roboHeroSwooshGrad)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="roboHeroSwooshGrad" x1="3" y1="6" x2="277" y2="6" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#5a0a8a" />
                      <stop offset="0.55" stopColor="#e91e63" />
                      <stop offset="1" stopColor="#e91e63" stopOpacity="0.15" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <p className="robo-hero-sub robo-hero-anim">
                Advanced Technology. Surgical Precision. Personalized Care.
              </p>

              <p className="robo-hero-desc robo-hero-anim">
                Explore modern robotic-assisted surgical techniques for selected laparoscopic and general surgical procedures, guided by experienced clinical judgment and patient-centered care.
              </p>

              <div className="robo-hero-highlights robo-hero-anim">
                {HERO_HIGHLIGHTS.map(({ id, label, Icon }) => (
                  <div key={id} className="robo-hero-highlight">
                    <span className="robo-hero-highlight-icon">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className="robo-hero-highlight-text">{label}</span>
                  </div>
                ))}
              </div>

              <div className="robo-hero-actions robo-hero-anim">
                <button
                  type="button"
                  className="robo-btn-primary"
                  onClick={() => navigate('/contact-us')}
                >
                  <CalendarDays size={16} />
                  <span>Book an Appointment</span>
                  <ArrowRight size={15} />
                </button>
                <a href={CLINIC_INFO.phone1Href} className="robo-btn-secondary">
                  <Phone size={15} />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            <div className="robo-hero-right robo-hero-anim">
              <div className="robo-hero-img-frame">
                <img
                  src="/renu-assets/robotic-or-hero.jpg"
                  alt="Robotic-assisted surgical system and equipment in a modern operating room"
                  className="robo-hero-img"
                />
                <div className="robo-hero-img-overlay" aria-hidden="true" />
              </div>
              <div className="robo-hero-float-badge">
                <Sparkles size={16} />
                <span>Surgeon-Controlled Precision System</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – WHAT IS ROBOTIC-ASSISTED SURGERY? */}
      <section className="robo-what-section">
        <div className="renu-container">
          <div className="robo-what-grid robo-reveal">
            <div className="robo-what-img-wrap">
              <img
                src="/renu-assets/robotic-console.jpg"
                alt="Surgeon-controlled robotic surgical console and sterile robotic arms in an operating theatre"
                className="robo-what-img"
                loading="lazy"
              />
            </div>

            <div className="robo-what-copy">
              <span className="robo-section-eyebrow">Understanding the Approach</span>
              <h2 className="robo-section-h2">What is Robotic-Assisted Surgery?</h2>
              <p className="robo-body-p">
                Robotic-assisted surgery is an advanced surgical approach that uses specialized robotic technology to assist surgeons during selected procedures.
              </p>
              <p className="robo-body-p">
                The surgeon operates the system using a specialized console and controls the surgical instruments throughout the procedure, combining human clinical expertise with refined mechanical stability.
              </p>

              <div className="robo-surgeon-control-card">
                <div className="robo-control-icon">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h3>100% Surgeon-Controlled Procedure</h3>
                  <p>
                    The robotic system does not perform surgery independently. Every movement of the surgical instruments is directly guided in real time by your surgeon.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 & 4 – SURGERY CATEGORIES */}
      <section className="robo-categories-section">
        <div className="renu-container">
          <div className="robo-section-head robo-reveal">
            <span className="robo-section-eyebrow">Clinical Applications</span>
            <h2 className="robo-section-h2">Robotic-Assisted Surgery Categories</h2>
            <p className="robo-section-lead">
              Suitability for robotic-assisted techniques is evaluated individually based on your diagnosis, medical history, and clinical findings.
            </p>
          </div>

          <div className="robo-cat-grid">
            {/* Card 1: Robotic-Assisted Laparoscopic Surgery */}
            <article className="robo-cat-card robo-reveal">
              <div className="robo-cat-img-box">
                <img
                  src="/renu-assets/robotic-laparoscopy.jpg"
                  alt="Robotic-assisted laparoscopic surgical instruments and high-definition visualization monitor"
                  loading="lazy"
                />
              </div>
              <div className="robo-cat-body">
                <div className="robo-cat-badge">
                  <Activity size={18} />
                  <span>Minimal Access Care</span>
                </div>
                <h3 className="robo-cat-title">Robotic-Assisted Laparoscopic Surgery</h3>
                <p className="robo-cat-text">
                  In selected laparoscopic procedures, robotic-assisted technology may support the surgeon with enhanced visualization, steady instrument control, and improved maneuverability within confined anatomical areas.
                </p>
                <p className="robo-cat-text">
                  Dr. Renu Pimpale evaluates each patient carefully to determine whether a standard laparoscopic or robotic-assisted minimal access approach is most appropriate for their condition.
                </p>
                <div className="robo-cat-actions">
                  <button
                    type="button"
                    className="robo-link-btn"
                    onClick={() => navigate('/procedures')}
                  >
                    <span>View Laparoscopic Procedures</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </article>

            {/* Card 2: Robotic-Assisted General Surgery */}
            <article className="robo-cat-card robo-reveal">
              <div className="robo-cat-img-box">
                <img
                  src="/renu-assets/robotic-or-hero.jpg"
                  alt="Modern general surgery operating room equipped for robotic-assisted procedures"
                  loading="lazy"
                />
              </div>
              <div className="robo-cat-body">
                <div className="robo-cat-badge">
                  <Stethoscope size={18} />
                  <span>General Surgical Care</span>
                </div>
                <h3 className="robo-cat-title">Robotic-Assisted General Surgery</h3>
                <p className="robo-cat-text">
                  Robotic-assisted techniques may be considered in selected general surgical procedures depending on the patient’s specific condition, surgical complexity, and thorough pre-operative medical evaluation.
                </p>
                <p className="robo-cat-text">
                  Not every general surgical procedure is performed robotically. Your consultation helps determine the safest, evidence-based surgical pathway tailored to your health needs.
                </p>
                <div className="robo-cat-actions">
                  <button
                    type="button"
                    className="robo-link-btn"
                    onClick={() => navigate('/contact-us')}
                  >
                    <span>Discuss Your Case</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 5 – POTENTIAL BENEFITS */}
      <section className="robo-benefits-section">
        <div className="renu-container">
          <div className="robo-section-head robo-reveal">
            <span className="robo-section-eyebrow">Key Advantages</span>
            <h2 className="robo-section-h2">Potential Benefits of Robotic-Assisted Surgery</h2>
            <p className="robo-section-lead">
              When clinically appropriate, robotic-assisted technology offers several potential advantages; individual outcomes vary based on patient health and procedure type.
            </p>
          </div>

          <div className="robo-benefits-grid">
            {BENEFITS.map(({ id, title, desc, Icon }) => (
              <div key={id} className="robo-benefit-card">
                <div className="robo-benefit-icon">
                  <Icon size={22} strokeWidth={1.9} />
                </div>
                <h3 className="robo-benefit-title">{title}</h3>
                <p className="robo-benefit-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 – HOW DOES IT WORK? */}
      <section className="robo-timeline-section">
        <div className="renu-container">
          <div className="robo-section-head robo-reveal">
            <span className="robo-section-eyebrow">Patient Care Journey</span>
            <h2 className="robo-section-h2">How Does Robotic-Assisted Surgery Work?</h2>
            <p className="robo-section-lead">
              A structured, transparent four-step pathway from initial consultation through post-surgical recovery.
            </p>
          </div>

          <div className="robo-timeline-grid">
            {TIMELINE_STEPS.map(({ step, title, desc, Icon }) => (
              <div key={step} className="robo-step-card">
                <div className="robo-step-top">
                  <span className="robo-step-num">{step}</span>
                  <span className="robo-step-icon">
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                </div>
                <h3 className="robo-step-title">{title}</h3>
                <p className="robo-step-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 – FREQUENTLY ASKED QUESTIONS */}
      <section className="robo-faq-section">
        <div className="renu-container">
          <div className="robo-section-head robo-reveal">
            <span className="robo-section-eyebrow">Patient Information</span>
            <h2 className="robo-section-h2">Frequently Asked Questions</h2>
            <p className="robo-section-lead">
              Clear, accurate answers to common patient questions about robotic-assisted surgical care.
            </p>
          </div>

          <div className="robo-faq-list robo-reveal">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`robo-faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="robo-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="robo-faq-chevron">
                      <ChevronDown size={18} />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="robo-faq-panel">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8 – FINAL APPOINTMENT CTA */}
      <section className="robo-cta-section">
        <div className="renu-container">
          <div className="robo-cta-box robo-reveal">
            <h2 className="robo-cta-h2">Looking for Advanced Surgical Care?</h2>
            <p className="robo-cta-desc">
              Consult a qualified surgeon to understand available surgical options and determine the most appropriate approach for your condition.
            </p>
            <div className="robo-cta-actions">
              <button
                type="button"
                className="robo-cta-white-btn"
                onClick={() => navigate('/contact-us')}
              >
                <CalendarDays size={16} />
                <span>Book an Appointment</span>
                <ArrowRight size={15} />
              </button>
              <a href={CLINIC_INFO.phone1Href} className="robo-cta-outline-btn">
                <Phone size={15} />
                <span>Call Now ({CLINIC_INFO.phone1})</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
