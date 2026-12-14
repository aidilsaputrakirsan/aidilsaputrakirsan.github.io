import { useEffect } from 'react';

// Original (dark) site — kept for rollback
import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import CursorEffect from './components/ui/CursorEffect';
import ScrollProgress from './components/ui/ScrollProgress';

// New Soft/Warm site — this is the founder profile page at /aidil/
// (entry: src/main-profile.jsx). The Myst Tech hub at / lives in HubApp.jsx.
import NavbarSoft from './components/layout/NavbarSoft';
import HeroSoft from './components/sections/HeroSoft';
import AboutSoft from './components/sections/AboutSoft';
import SkillsSoft from './components/sections/SkillsSoft';
import ExperienceSoft from './components/sections/ExperienceSoft';
import ProjectsSoft from './components/sections/ProjectsSoft';
import ResearchSoft from './components/sections/ResearchSoft';
import ContactSoft from './components/sections/ContactSoft';
import InstagramSoft from './components/sections/InstagramSoft';
import FooterSoft from './components/layout/FooterSoft';
import CvModal from './components/cv/CvModal';
import SupportModal from './components/support/SupportModal';
import MystSparks from './components/ui/MystSparks';
import { LangProvider } from './i18n/LangContext';
import { FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';
import { instagram } from './data/social';

// ARCHIVE — this founder profile is no longer built or deployed (see vite.config.js).
// Navbar/Footer defaults are now company-neutral, so the profile passes its own.
const profileLinks = [
  [{ en: 'About', id: 'Tentang' }, '#about'],
  [{ en: 'Skills', id: 'Keahlian' }, '#skills'],
  [{ en: 'Research', id: 'Riset' }, '#research'],
  [{ en: 'Journey', id: 'Perjalanan' }, '#experience'],
  [{ en: 'Work', id: 'Karya' }, '#projects'],
  [{ en: 'Learn', id: 'Belajar' }, '#instagram'],
  [{ en: 'Contact', id: 'Kontak' }, '#contact'],
];
const profileBrand = (
  <span>
    Aidil<span className="text-warmPeach">.</span>
  </span>
);
const profileCta = { label: { en: 'Download CV', id: 'Unduh CV' }, onClick: () => window.dispatchEvent(new CustomEvent('open-cv')) };
const profileLabels = {
  coffee: { en: 'Buy me a coffee', id: 'Traktir kopi' },
  light: { en: 'Light mode', id: 'Mode terang' },
  dark: { en: 'Dark mode', id: 'Mode gelap' },
  menu: 'Menu',
};
const profileSocials = [
  { href: instagram.url, label: `@${instagram.handle}`, Icon: FiInstagram },
  { href: 'https://github.com/aidilsaputrakirsan', label: 'GitHub', Icon: FiGithub },
  { href: 'https://id.linkedin.com/in/aidil-saputra-kirsan-0808911bb', label: 'LinkedIn', Icon: FiLinkedin },
];

// Toggle: true = new Soft/Warm site, false = original dark site
const USE_SOFT = true;

function App() {
  useEffect(() => {
    if (USE_SOFT) return;
    // AOS only animates the old dark theme — load it lazily on rollback so it
    // stays out of the live bundle's critical path.
    Promise.all([import('aos'), import('aos/dist/aos.css')]).then(([AOS]) => {
      AOS.default.init({ duration: 800, once: false, mirror: true });
    });
  }, []);

  if (USE_SOFT) {
    return (
      <LangProvider>
        <MystSparks>
        <div className="bg-warmBg font-body text-warmInk">
          <NavbarSoft links={profileLinks} brand={profileBrand} cta={profileCta} labels={profileLabels} back={{ label: 'Myst Tech', href: '/' }} />
          <main>
            <HeroSoft />
            <AboutSoft />
            <SkillsSoft />
            <ResearchSoft />
            <ExperienceSoft />
            <ProjectsSoft />
            <InstagramSoft />
            <ContactSoft />
          </main>
          <FooterSoft
            brand={profileBrand}
            tagline={{ en: 'Founder of Myst Tech & Lecturer · Balikpapan, Indonesia', id: 'Founder Myst Tech & Dosen · Balikpapan, Indonesia' }}
            copyright={{ en: 'Aidil Saputra Kirsan. All rights reserved.', id: 'Aidil Saputra Kirsan. Hak cipta dilindungi.' }}
            coffeeLabel={profileLabels.coffee}
            socials={profileSocials}
          />
          <CvModal />
          <SupportModal />
        </div>
        </MystSparks>
      </LangProvider>
    );
  }

  return (
    <>
      <ScrollProgress />
      <CursorEffect />
      <Layout>
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
        </main>
      </Layout>
    </>
  );
}

export default App;
