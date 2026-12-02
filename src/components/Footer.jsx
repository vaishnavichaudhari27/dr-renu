import { Mail, MapPin, Phone } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { CLINIC_INFO, CONSULTING_PLACES } from '../data/siteData';
import './Footer.css';

export default function Footer() {
  const { navigate } = useRouter();

  return (
    <footer className="renu-footer">
      <div className="renu-container">
        <div className="renu-footer-grid">
          <div className="renu-footer-brand">
            <img src={CLINIC_INFO.logo} alt={CLINIC_INFO.doctorName} />
            <p>{CLINIC_INFO.tagline}</p>
          </div>

          <div className="renu-footer-col">
            <h4>Quick Links</h4>
            <ul className="renu-footer-links">
              <li><button type="button" onClick={() => navigate('/')}>Home</button></li>
              <li><button type="button" onClick={() => navigate('/about-us')}>About Doctor</button></li>
              <li><button type="button" onClick={() => navigate('/conditions')}>Conditions Treated</button></li>
              <li><button type="button" onClick={() => navigate('/procedures')}>Laparoscopic Procedures</button></li>
              <li><button type="button" onClick={() => navigate('/anorectal-surgeries')}>Anorectal Surgeries</button></li>
              <li><button type="button" onClick={() => navigate('/testimonial')}>Testimonials</button></li>
              <li><button type="button" onClick={() => navigate('/contact-us')}>Contact Us</button></li>
            </ul>
          </div>

          <div className="renu-footer-col">
            <h4>Reach Us Here</h4>
            <ul className="renu-footer-links">
              <li>
                <a href={`mailto:${CLINIC_INFO.email}`}>
                  <Mail size={15} />
                  <span>{CLINIC_INFO.email}</span>
                </a>
              </li>
              <li>
                <a href={CLINIC_INFO.phone1Href}>
                  <Phone size={15} />
                  <span>{CLINIC_INFO.phone1}</span>
                </a>
              </li>
              <li>
                <a href={CLINIC_INFO.phone2Href}>
                  <Phone size={15} />
                  <span>{CLINIC_INFO.phone2}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="renu-footer-col">
            <h4>Our Locations</h4>
            {CONSULTING_PLACES.map((loc) => (
              <div key={loc.name} className="renu-footer-loc">
                <strong>
                  <MapPin size={12} style={{ display: 'inline', marginRight: 5 }} />
                  {loc.name}
                </strong>
                <span>{loc.address}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="renu-footer-bottom">
          <span>© {new Date().getFullYear()} Dr. Renu Pimpale. All Rights Reserved.</span>
          <span>{CLINIC_INFO.timings}</span>
        </div>
      </div>
    </footer>
  );
}
