import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { CLINIC_INFO } from '../data/siteData';
import {
  ANORECTAL_LIST,
  CONDITIONS_LIST,
  PROCEDURES_LIST,
} from '../data/servicesData';
import './Header.css';

export default function Header() {
  const { path, navigate } = useRouter();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const toggleMenu = (name) => {
    setOpenMenu((prev) => (prev === name ? null : name));
  };

  const go = (to) => {
    setOpenMenu(null);
    setMobileOpen(false);
    navigate(to);
  };

  const normalizedPath = path !== '/' ? path.replace(/\/+$/, '') : '/';
  const isConditions =
    normalizedPath === '/conditions' ||
    CONDITIONS_LIST.some((c) => c.path === normalizedPath);
  const isProcedures =
    normalizedPath === '/procedures' ||
    normalizedPath === '/robotic-assisted-surgery' ||
    PROCEDURES_LIST.some((p) => p.path === normalizedPath);
  const isAnorectal =
    normalizedPath === '/anorectal-surgeries' ||
    ANORECTAL_LIST.some((a) => a.path === normalizedPath);

  return (
    <header className="renu-site-header">
      {/* Level 1: White Contact Header */}
      <div className="renu-top-bar">
        <div className="renu-container renu-top-inner">
          <div className="renu-top-left">
            <a
              href="/"
              className="renu-logo-link"
              onClick={(e) => {
                e.preventDefault();
                go('/');
              }}
            >
              <img
                src={CLINIC_INFO.logo}
                alt="Dr. Renu Pimpale - MBBS, MS (General Surgery), FMAS, FIAGES"
                className="renu-logo-img"
              />
            </a>

            <span className="renu-top-divider" aria-hidden="true" />

            <div className="renu-contact-items">
              <a href={`mailto:${CLINIC_INFO.email}`} className="renu-contact-chip">
                <span className="renu-contact-icon">
                  <Mail size={14} />
                </span>
                <span>{CLINIC_INFO.email}</span>
              </a>

              <a href={CLINIC_INFO.phone1Href} className="renu-contact-chip">
                <span className="renu-contact-icon">
                  <Phone size={14} />
                </span>
                <span>{CLINIC_INFO.phone1}</span>
              </a>

              <a href={CLINIC_INFO.phone2Href} className="renu-contact-chip">
                <span className="renu-contact-icon">
                  <Phone size={14} />
                </span>
                <span>{CLINIC_INFO.phone2}</span>
              </a>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="renu-header-cta"
              onClick={() => go('/contact-us')}
            >
              <CalendarDays size={15} />
              <span>Book Appointment</span>
              <ArrowRight size={14} />
            </button>

            <button
              type="button"
              className="renu-mobile-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </div>

      {/* Level 2: Deep Purple Navigation Bar */}
      <nav ref={navRef} className="renu-main-nav" aria-label="Main Navigation">
        <div className="renu-container renu-nav-inner">
          <ul className="renu-nav-list">
            <li className="renu-nav-item">
              <button
                type="button"
                className={`renu-nav-btn ${path === '/' ? 'is-active' : ''}`}
                onClick={() => go('/')}
              >
                Home
              </button>
            </li>

            <li className="renu-nav-item">
              <button
                type="button"
                className={`renu-nav-btn ${path === '/about-us' ? 'is-active' : ''}`}
                onClick={() => go('/about-us')}
              >
                About Doctor
              </button>
            </li>

            <li
              className="renu-nav-item"
              onMouseEnter={() => setOpenMenu('conditions')}
            >
              <button
                type="button"
                className={`renu-nav-btn ${isConditions ? 'is-active' : ''}`}
                aria-expanded={openMenu === 'conditions'}
                onClick={() => toggleMenu('conditions')}
              >
                <span>Conditions</span>
                <ChevronDown size={14} />
              </button>
              {openMenu === 'conditions' && (
                <div className="renu-dropdown-panel is-two-col">
                  {CONDITIONS_LIST.map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      className="renu-dropdown-link"
                      onClick={() => go(item.path)}
                    >
                      <span>{item.title}</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    className="renu-dropdown-link renu-dropdown-all"
                    onClick={() => go('/conditions')}
                  >
                    <span>View All 15 Conditions →</span>
                  </button>
                </div>
              )}
            </li>

            <li
              className="renu-nav-item"
              onMouseEnter={() => setOpenMenu('procedures')}
            >
              <button
                type="button"
                className={`renu-nav-btn ${isProcedures ? 'is-active' : ''}`}
                aria-expanded={openMenu === 'procedures'}
                onClick={() => toggleMenu('procedures')}
              >
                <span>Procedures</span>
                <ChevronDown size={14} />
              </button>
              {openMenu === 'procedures' && (
                <div className="renu-dropdown-panel is-two-col">
                  {PROCEDURES_LIST.map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      className="renu-dropdown-link"
                      onClick={() => go(item.path)}
                    >
                      <span>{item.title}</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    className="renu-dropdown-link"
                    onClick={() => go('/robotic-assisted-surgery/')}
                  >
                    <span>Robotic-Assisted Surgery</span>
                  </button>
                  <button
                    type="button"
                    className="renu-dropdown-link renu-dropdown-all"
                    onClick={() => go('/procedures')}
                  >
                    <span>View All 11 Procedures →</span>
                  </button>
                </div>
              )}
            </li>

            <li
              className="renu-nav-item"
              onMouseEnter={() => setOpenMenu('anorectal')}
            >
              <button
                type="button"
                className={`renu-nav-btn ${isAnorectal ? 'is-active' : ''}`}
                aria-expanded={openMenu === 'anorectal'}
                onClick={() => toggleMenu('anorectal')}
              >
                <span>Anorectal Surgeries</span>
                <ChevronDown size={14} />
              </button>
              {openMenu === 'anorectal' && (
                <div className="renu-dropdown-panel">
                  {ANORECTAL_LIST.map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      className="renu-dropdown-link"
                      onClick={() => go(item.path)}
                    >
                      <span>{item.title}</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    className="renu-dropdown-link renu-dropdown-all"
                    onClick={() => go('/anorectal-surgeries')}
                  >
                    <span>Anorectal Surgeries Overview →</span>
                  </button>
                </div>
              )}
            </li>

            <li className="renu-nav-item">
              <button
                type="button"
                className={`renu-nav-btn ${path === '/testimonial' ? 'is-active' : ''}`}
                onClick={() => go('/testimonial')}
              >
                Testimonials
              </button>
            </li>

            <li className="renu-nav-item">
              <button
                type="button"
                className={`renu-nav-btn ${path === '/contact-us' ? 'is-active' : ''}`}
                onClick={() => go('/contact-us')}
              >
                Contact Us
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="renu-mobile-drawer">
          <div className="renu-mobile-links">
            <button type="button" className={`renu-mobile-btn ${path === '/' ? 'is-active' : ''}`} onClick={() => go('/')}>
              Home
            </button>
            <button type="button" className={`renu-mobile-btn ${path === '/about-us' ? 'is-active' : ''}`} onClick={() => go('/about-us')}>
              About Doctor
            </button>
            <button type="button" className={`renu-mobile-btn ${isConditions ? 'is-active' : ''}`} onClick={() => go('/conditions')}>
              Conditions (15)
            </button>
            <button type="button" className={`renu-mobile-btn ${isProcedures ? 'is-active' : ''}`} onClick={() => go('/procedures')}>
              Procedures (11)
            </button>
            <button type="button" className={`renu-mobile-btn ${normalizedPath === '/robotic-assisted-surgery' ? 'is-active' : ''}`} onClick={() => go('/robotic-assisted-surgery/')}>
              Robotic-Assisted Surgery
            </button>
            <button type="button" className={`renu-mobile-btn ${isAnorectal ? 'is-active' : ''}`} onClick={() => go('/anorectal-surgeries')}>
              Anorectal Surgeries (4)
            </button>
            <button type="button" className={`renu-mobile-btn ${path === '/testimonial' ? 'is-active' : ''}`} onClick={() => go('/testimonial')}>
              Testimonials
            </button>
            <button type="button" className={`renu-mobile-btn ${path === '/contact-us' ? 'is-active' : ''}`} onClick={() => go('/contact-us')}>
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
