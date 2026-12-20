// Myst Tech hub — myst-tech.com/
// One gate to every Myst app. Content comes from src/data/products.js.
// Bilingual (EN default / ID) via src/i18n/LangContext.jsx.
import NavbarSoft from './components/layout/NavbarSoft';
import FooterSoft from './components/layout/FooterSoft';
import HeroHub from './components/hub/HeroHub';
import VideoHub from './components/hub/VideoHub';
import ServicesHub from './components/hub/ServicesHub';
import ProductsHub from './components/hub/ProductsHub';
import CoreHub from './components/hub/CoreHub';
import ContactHub from './components/hub/ContactHub';
import MystMark from './components/ui/MystMark';
import SupportModal from './components/support/SupportModal';
import MystSparks from './components/ui/MystSparks';
import { liveProducts } from './data/products';
import { company } from './data/company';
import { LangProvider, useLang } from './i18n/LangContext';

// Company site only: no founder section, personal socials or profile link
// (FounderHub / InstagramSoft / the /aidil/ page stay in the repo, unused).
const links = [
  [{ en: 'Services', id: 'Layanan' }, '#layanan'],
  [{ en: 'Apps', id: 'Aplikasi' }, '#produk'],
  ['Myst-Core', '#core'],
  [{ en: 'Contact', id: 'Kontak' }, '#kontak'],
];

const navLabels = {
  coffee: { en: 'Support Myst Tech', id: 'Dukung Myst Tech' },
  light: { en: 'Light mode', id: 'Mode terang' },
  dark: { en: 'Dark mode', id: 'Mode gelap' },
  menu: 'Menu',
};

const brand = (
  <>
    <MystMark className="h-7 w-7" />
    Myst<span className="-ml-1 text-warmPeach">Tech</span>
  </>
);

function Hub() {
  const { t } = useLang();
  return (
    <MystSparks>
    <div className="bg-warmBg font-body text-warmInk">
      <NavbarSoft
        links={links}
        brand={brand}
        labels={navLabels}
        cta={{ label: { en: 'Request a quote', id: 'Minta penawaran' }, href: '#kontak' }}
      />
      <main>
        <HeroHub />
        <VideoHub />
        <ServicesHub />
        <ProductsHub />
        <CoreHub />
        <ContactHub />
      </main>
      <FooterSoft
        brand={brand}
        tagline={{
          en: 'Software, AI, hosting & IT procurement · Balikpapan, Indonesia',
          id: 'Perangkat lunak, AI, hosting & pengadaan TI · Balikpapan, Indonesia',
        }}
        copyright={`${company.legalName}. ${t({ en: 'All rights reserved.', id: 'Hak cipta dilindungi.' })}`}
        coffeeLabel={navLabels.coffee}
      >
        <nav aria-label={t({ en: 'All apps', id: 'Semua aplikasi' })} className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 md:justify-start">
          {liveProducts().map((p) => (
            <a key={p.id} href={p.url} target="_blank" rel="noreferrer" className="font-body text-sm font-medium text-warmMuted hover:text-warmInk">
              {p.title}
            </a>
          ))}
          <a href="https://myst-tech.com/myst-core/" target="_blank" rel="noreferrer" className="font-body text-sm font-medium text-warmMuted hover:text-warmInk">
            Myst-Core Docs
          </a>
        </nav>
      </FooterSoft>
      <SupportModal />
    </div>
    </MystSparks>
  );
}

function HubApp() {
  return (
    <LangProvider>
      <Hub />
    </LangProvider>
  );
}

export default HubApp;
