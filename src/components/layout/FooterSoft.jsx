/* eslint-disable no-unused-vars */
import { FiArrowUp, FiCoffee } from 'react-icons/fi';
import VisitorCounter from '../ui/VisitorCounter';
import { useLang } from '../../i18n/LangContext';
import { company, registrationLine } from '../../data/company';

// Defaults are company-neutral (the hub). Page-specific values — e.g. the archived
// founder profile's brand and personal socials — are passed in by that page.
// socials: [{ href, label, Icon }] — icon links next to the coffee button.
function FooterSoft({
  brand = company.brand,
  tagline = '',
  copyright = company.legalName,
  coffeeLabel = { en: 'Support Myst Tech', id: 'Dukung Myst Tech' },
  socials = [],
  children = null,
}) {
  const { t } = useLang();
  return (
    <footer className="border-t border-warmLine bg-warmBg text-warmInk">
      <div className="container mx-auto px-6 max-w-[1100px] py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <a href="#hero" className="inline-flex items-center gap-2 font-display text-xl font-extrabold tracking-tight">
              {brand}
            </a>
            {tagline && <p className="mt-1 font-body text-sm text-warmMuted">{t(tagline)}</p>}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <VisitorCounter />
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-support'))}
              aria-label={t(coffeeLabel)}
              title={t(coffeeLabel)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-warmLine hover:border-warmPeach hover:text-warmPeach"
            >
              <FiCoffee />
            </button>
            {socials.map(({ href, label, Icon }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-warmLine hover:border-warmPeach hover:text-warmPeach"><Icon /></a>
            ))}
            <a href="#hero" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-warmInk text-warmBg hover:-translate-y-0.5 transition-transform"><FiArrowUp /></a>
          </div>
        </div>

        {children}

        <div className="mt-8 border-t border-warmLine pt-6 text-center font-body text-sm text-warmMuted">
          © {new Date().getFullYear()} {t(copyright)}
          <p className="mt-1 text-xs">
            {t({ en: `${company.brand} is operated by`, id: `${company.brand} dikelola oleh` })}{' '}
            <span className="font-semibold text-warmInk">{company.legalName}</span>
            {registrationLine() && ` · ${registrationLine()}`}
            {company.address && ` · ${company.address}`}
            {company.email && (
              <>
                {' · '}
                <a href={`mailto:${company.email}`} className="hover:text-warmPeach">
                  {company.email}
                </a>
              </>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default FooterSoft;
