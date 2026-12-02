import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Building2,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import {
  CLINIC_INFO,
  CONSULTING_PLACES,
  HOSPITAL_ATTACHMENTS,
} from '../../data/siteData';
import './Contact.css';

const ALL_LOCATIONS = [...HOSPITAL_ATTACHMENTS, ...CONSULTING_PLACES];

export default function Contact() {
  const { navigate } = useRouter();
  const rootRef = useRef(null);
  const [mapLoc, setMapLoc] = useState(ALL_LOCATIONS[0]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    location: 'Ruby Hall Clinic, Hinjawadi',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.location-card', {
        y: 18,
        duration: 0.48,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Appointment Enquiry - ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nPreferred Location: ${form.location}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${CLINIC_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div ref={rootRef} className="contact-page">
      <section className="inner-hero">
        <div className="renu-container inner-hero-content">
          <div className="inner-breadcrumb">
            <button type="button" onClick={() => navigate('/')}>Home</button>
            <span>/</span>
            <span>Contact Us</span>
          </div>
          <h1>Get In Touch</h1>
          <p>
            Have a question or want to book an appointment with Dr. Renu Pimpale? Reach us by phone, email, or visit any of our attached hospitals and consulting clinics in Pune.
          </p>
        </div>
      </section>

      <section className="contact-top-section">
        <div className="renu-container contact-split-grid">
          <div className="contact-direct-card">
            <h2>Reach Us Directly</h2>
            <p>
              Speak directly with our appointment desk for consultations across Hinjawadi, Baner, Wakad, and Aundh.
            </p>

            <div className="contact-method-list">
              <a href={CLINIC_INFO.phone1Href} className="contact-method-item">
                <span className="contact-method-icon"><Phone size={18} /></span>
                <div>
                  <div style={{ fontSize: 12, opacity: 0.8 }}>Primary Phone</div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>{CLINIC_INFO.phone1}</div>
                </div>
              </a>

              <a href={CLINIC_INFO.phone2Href} className="contact-method-item">
                <span className="contact-method-icon"><Phone size={18} /></span>
                <div>
                  <div style={{ fontSize: 12, opacity: 0.8 }}>Alternate Phone</div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>{CLINIC_INFO.phone2}</div>
                </div>
              </a>

              <a href={`mailto:${CLINIC_INFO.email}`} className="contact-method-item">
                <span className="contact-method-icon"><Mail size={18} /></span>
                <div>
                  <div style={{ fontSize: 12, opacity: 0.8 }}>Official Email</div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>{CLINIC_INFO.email}</div>
                </div>
              </a>
            </div>
          </div>

          <div className="contact-form-card">
            <h2>Appointment Enquiry Form</h2>
            {submitted ? (
              <div style={{ padding: '24px 0', textAlign: 'center' }}>
                <CheckCircle2 size={46} color="#a81c79" style={{ margin: '0 auto 12px' }} />
                <h3 style={{ fontSize: 20, fontWeight: 800, color: '#480c63', marginBottom: 6 }}>
                  Enquiry Prepared
                </h3>
                <p style={{ fontSize: 14, color: '#594466', marginBottom: 18 }}>
                  Your email client has been opened to send your enquiry to {CLINIC_INFO.email}. You can also call {CLINIC_INFO.phone1} directly.
                </p>
                <button type="button" className="renu-pill-btn" onClick={() => setSubmitted(false)}>
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form className="contact-form-grid" onSubmit={handleSubmit}>
                <div className="contact-form-row">
                  <input
                    required
                    type="text"
                    placeholder="Full Name *"
                    className="contact-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone Number *"
                    className="contact-input"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div className="contact-form-row">
                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    className="contact-input"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                  <select
                    className="contact-input"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                  >
                    {[...HOSPITAL_ATTACHMENTS, ...CONSULTING_PLACES].map((loc) => (
                      <option key={loc.name} value={loc.name}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={4}
                  placeholder="Describe your symptoms or preferred consultation location..."
                  className="contact-input"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <button type="submit" className="renu-pill-btn" style={{ justifyContent: 'center' }}>
                  <Send size={16} />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="locations-section">
        <div className="renu-container">
          <h2 className="locations-heading">
            <Building2 size={24} color="#a81c79" />
            <span>Hospital Attachments</span>
          </h2>
          <div className="locations-grid">
            {HOSPITAL_ATTACHMENTS.map((h) => (
              <article key={h.name} className="location-card">
                <div>
                  <span className="location-area-tag">{h.area}</span>
                  <h3 style={{ marginTop: 10, marginBottom: 8 }}>{h.name}</h3>
                  <p>{h.address}</p>
                </div>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(h.name + ' ' + h.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 13, fontWeight: 700, color: '#a81c79' }}
                >
                  View on Google Maps →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="locations-section">
        <div className="renu-container">
          <h2 className="locations-heading">
            <MapPin size={24} color="#a81c79" />
            <span>Consulting Places</span>
          </h2>
          <div className="locations-grid">
            {CONSULTING_PLACES.map((c) => (
              <article key={c.name} className="location-card">
                <div>
                  <span className="location-area-tag">{c.area}</span>
                  <h3 style={{ marginTop: 10, marginBottom: 8 }}>{c.name}</h3>
                  <p>{c.address}</p>
                </div>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(c.name + ' ' + c.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 13, fontWeight: 700, color: '#a81c79' }}
                >
                  View on Google Maps →
                </a>
              </article>
            ))}
          </div>

          <div className="contact-map-wrap">
            <div className="contact-map-tabs" role="tablist" aria-label="Select clinic location on map">
              {ALL_LOCATIONS.map((loc) => (
                <button
                  key={loc.name}
                  type="button"
                  role="tab"
                  aria-selected={mapLoc.name === loc.name}
                  className={`contact-map-tab ${mapLoc.name === loc.name ? 'is-active' : ''}`}
                  onClick={() => setMapLoc(loc)}
                >
                  {loc.name}
                </button>
              ))}
            </div>
            <iframe
              title={`Map for ${mapLoc.name}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(mapLoc.name + ' ' + mapLoc.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="360"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
