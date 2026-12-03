import { useEffect } from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import Header from './components/Header';
import Footer from './components/Footer';
import RectalHealthBanner from './components/RectalHealthBanner';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Conditions from './pages/Conditions/Conditions';
import ConditionDetail from './pages/Conditions/ConditionDetail';
import Procedures from './pages/Procedures/Procedures';
import ProcedureDetail from './pages/Procedures/ProcedureDetail';
import RoboticAssistedSurgery from './pages/Procedures/RoboticAssistedSurgery';
import Anorectal from './pages/Anorectal/Anorectal';
import AnorectalDetail from './pages/Anorectal/AnorectalDetail';
import Testimonials from './pages/Testimonials/Testimonials';
import Contact from './pages/Contact/Contact';
import {
  ANORECTAL_LIST,
  CONDITIONS_LIST,
  PROCEDURES_LIST,
} from './data/servicesData';

function AppRoutes() {
  const { path } = useRouter();
  const normalizedPath = path !== '/' ? path.replace(/\/+$/, '') : '/';

  const matchedCondition = CONDITIONS_LIST.find((c) => c.path === normalizedPath);
  const matchedProcedure = PROCEDURES_LIST.find((p) => p.path === normalizedPath);
  const matchedAnorectal = ANORECTAL_LIST.find((a) => a.path === normalizedPath);
  const isRoboticPage = normalizedPath === '/robotic-assisted-surgery';

  useEffect(() => {
    let title = "Dr. Renu Pimpale | Consultant General & Laparoscopic Surgeon in Pune";
    let description =
      'Dr. Renu Pimpale (MBBS, MS General Surgery, FMAS, FIAGES) — Consultant General & Laparoscopic Surgeon, Proctologist & Colorectal Surgeon in Pune.';
    let canonicalHref = `https://dr-renu.vercel.app${normalizedPath === '/' ? '/' : normalizedPath}`;

    if (normalizedPath === '/about-us') {
      title = 'About Dr. Renu Pimpale | Female Laparoscopic Surgeon in Pune';
    } else if (normalizedPath === '/conditions') {
      title = 'Conditions Treated | Dr. Renu Pimpale';
    } else if (normalizedPath === '/procedures') {
      title = 'Laparoscopic & Surgical Procedures | Dr. Renu Pimpale';
    } else if (isRoboticPage) {
      title = 'Robotic-Assisted Surgery | Dr. Renu Pimpale';
      description =
        'Explore robotic-assisted laparoscopic and general surgery approaches, advanced surgical technology and personalized surgical care with Dr. Renu Pimpale.';
      canonicalHref = 'https://dr-renu.vercel.app/robotic-assisted-surgery/';
    } else if (normalizedPath === '/anorectal-surgeries') {
      title = 'Anorectal Surgeries & Laser Piles Treatment | Dr. Renu Pimpale';
    } else if (normalizedPath === '/testimonial') {
      title = 'Patient Testimonials | Dr. Renu Pimpale';
    } else if (normalizedPath === '/contact-us') {
      title = 'Contact Us | Dr. Renu Pimpale - Pune & Pimpri-Chinchwad';
    } else if (matchedCondition) {
      title = `${matchedCondition.title} | Dr. Renu Pimpale`;
    } else if (matchedProcedure) {
      title = `${matchedProcedure.title} | Dr. Renu Pimpale`;
    } else if (matchedAnorectal) {
      title = `${matchedAnorectal.title} | Dr. Renu Pimpale`;
    }
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalHref);
  }, [normalizedPath, isRoboticPage, matchedCondition, matchedProcedure, matchedAnorectal]);

  let pageView = <Home />;
  if (normalizedPath === '/about-us') pageView = <About />;
  else if (normalizedPath === '/conditions') pageView = <Conditions />;
  else if (normalizedPath === '/procedures') pageView = <Procedures />;
  else if (isRoboticPage) pageView = <RoboticAssistedSurgery />;
  else if (normalizedPath === '/anorectal-surgeries') pageView = <Anorectal />;
  else if (normalizedPath === '/testimonial') pageView = <Testimonials />;
  else if (normalizedPath === '/contact-us') pageView = <Contact />;
  else if (matchedCondition) pageView = <ConditionDetail condition={matchedCondition} />;
  else if (matchedProcedure) pageView = <ProcedureDetail procedure={matchedProcedure} />;
  else if (matchedAnorectal) pageView = <AnorectalDetail item={matchedAnorectal} />;

  return (
    <>
      <Header />
      <main>{pageView}</main>
      <RectalHealthBanner />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppRoutes />
    </RouterProvider>
  );
}
