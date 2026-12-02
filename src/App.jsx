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

  const matchedCondition = CONDITIONS_LIST.find((c) => c.path === path);
  const matchedProcedure = PROCEDURES_LIST.find((p) => p.path === path);
  const matchedAnorectal = ANORECTAL_LIST.find((a) => a.path === path);

  useEffect(() => {
    let title = "Dr. Renu Pimpale | Consultant General & Laparoscopic Surgeon in Pune";
    if (path === '/about-us') {
      title = 'About Dr. Renu Pimpale | Female Laparoscopic Surgeon in Pune';
    } else if (path === '/conditions') {
      title = 'Conditions Treated | Dr. Renu Pimpale';
    } else if (path === '/procedures') {
      title = 'Laparoscopic & Surgical Procedures | Dr. Renu Pimpale';
    } else if (path === '/anorectal-surgeries') {
      title = 'Anorectal Surgeries & Laser Piles Treatment | Dr. Renu Pimpale';
    } else if (path === '/testimonial') {
      title = 'Patient Testimonials | Dr. Renu Pimpale';
    } else if (path === '/contact-us') {
      title = 'Contact Us | Dr. Renu Pimpale - Pune & Pimpri-Chinchwad';
    } else if (matchedCondition) {
      title = `${matchedCondition.title} | Dr. Renu Pimpale`;
    } else if (matchedProcedure) {
      title = `${matchedProcedure.title} | Dr. Renu Pimpale`;
    } else if (matchedAnorectal) {
      title = `${matchedAnorectal.title} | Dr. Renu Pimpale`;
    }
    document.title = title;
  }, [path, matchedCondition, matchedProcedure, matchedAnorectal]);

  let pageView = <Home />;
  if (path === '/about-us') pageView = <About />;
  else if (path === '/conditions') pageView = <Conditions />;
  else if (path === '/procedures') pageView = <Procedures />;
  else if (path === '/anorectal-surgeries') pageView = <Anorectal />;
  else if (path === '/testimonial') pageView = <Testimonials />;
  else if (path === '/contact-us') pageView = <Contact />;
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
