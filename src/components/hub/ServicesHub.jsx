/* eslint-disable no-unused-vars */
// "Bidang usaha" — what PT Myst Tech Core does beyond its own apps.
// Content: src/data/services.js (each service → KBLI codes in src/data/company.js).
// One board, one row per service, threaded by a vermilion line (the "benang merah")
// — deliberately not an icon-card grid.
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiArrowDown, FiPlay } from 'react-icons/fi';
import { services, serviceStory } from '../../data/services';
import { company, kbli, mailtoQuote } from '../../data/company';
import { useLang } from '../../i18n/LangContext';
import { playVideoAt, formatTime } from '../../data/video';

const kbliName = (code) => kbli.find((k) => k.code === code)?.name ?? '';
const numberOf = (id) => String(services.findIndex((s) => s.id === id) + 1).padStart(2, '0');

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
};

function ServiceRow({ s, n }) {
  const { t } = useLang();
  const action = s.href
    ? { href: s.href, label: { en: 'See the apps', id: 'Lihat aplikasi' }, Icon: FiArrowDown }
    : { href: mailtoQuote(t(s.title)), label: { en: 'Request a quote', id: 'Minta penawaran' }, Icon: FiArrowUpRight };

  return (
    <motion.li
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative grid grid-cols-[2.25rem_1fr] gap-x-4 gap-y-5 border-b border-warmLine py-7 pl-5 pr-6 last:border-b-0 md:grid-cols-[2.25rem_1fr_15rem] md:items-center md:gap-x-8 md:pl-7 md:pr-8 lg:grid-cols-[2.25rem_1fr_19rem]"
    >
      {/* Knot on the thread */}
      <span className="relative z-10 flex h-9 w-9 items-center justify-center self-start rounded-full border-2 border-warmPeach bg-warmBg font-body text-xs font-bold tabular-nums text-warmPeach transition-colors group-hover:bg-warmPeach group-hover:text-warmBg md:mt-1">
        {String(n).padStart(2, '0')}
      </span>

      <div>
        <h3 className="font-display text-xl font-bold leading-snug md:text-2xl">{t(s.title)}</h3>
        <p className="mt-1.5 max-w-xl font-body text-sm leading-relaxed text-warmMuted md:text-[15px]">{t(s.desc)}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {s.items.map((it) => (
            <li key={it.en} className="rounded-full border border-warmLine bg-warmCard px-3 py-1 font-body text-[13px] font-medium text-warmInk">
              {t(it)}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={action.href}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-warmLine px-4 py-2 font-body text-sm font-semibold text-warmInk transition-colors hover:border-warmPeach hover:text-warmPeach"
          >
            {t(action.label)} <action.Icon />
          </a>
          <p className="font-mono text-[11px] tracking-wide text-warmMuted">
            KBLI{' '}
            {s.kbli.map((code, i) => (
              <span key={code}>
                {i > 0 && ' · '}
                <abbr title={kbliName(code)} className="cursor-help no-underline decoration-dotted hover:text-warmInk hover:underline">
                  {code}
                </abbr>
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* A still from the company video — click plays that part of the film */}
      {s.image && (
        <button
          type="button"
          onClick={() => playVideoAt(s.videoAt ?? 0)}
          aria-label={t({ en: `Watch “${s.title.en}” in the company video`, id: `Tonton “${s.title.id}” di video perusahaan` })}
          className="group/still relative col-start-2 overflow-hidden rounded-2xl border border-warmLine shadow-soft transition-shadow hover:shadow-soft-lg md:col-start-auto"
        >
          <img
            src={s.image}
            alt=""
            loading="lazy"
            width="800"
            height="500"
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover/still:scale-105"
          />
          <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 font-body text-[11px] font-semibold text-white backdrop-blur transition-colors group-hover/still:bg-warmPeach">
            <FiPlay className="text-[10px]" /> {formatTime(s.videoAt ?? 0)}
          </span>
        </button>
      )}
    </motion.li>
  );
}

function ServicesHub() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  // The thread starts at scaleY 0 (zero area), so it can't watch itself — watch the list.
  const listRef = useRef(null);
  const listInView = useInView(listRef, { once: true, margin: '-80px' });

  return (
    <section id="layanan" className="relative overflow-hidden bg-warmCard py-24 text-warmInk md:py-32">
      <div className="container mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div {...reveal} transition={{ duration: 0.6 }} className="max-w-2xl">
            <span className="font-body text-sm font-semibold uppercase tracking-widest text-warmPeach">
              {t({ en: 'What we do', id: 'Bidang usaha' })}
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
              {t({ en: 'From the device on the desk to the AI on the server.', id: 'Dari perangkat di meja sampai AI di server.' })}
            </h2>
            <p className="mt-5 font-body text-lg leading-relaxed text-warmMuted">
              {t({
                en: 'Myst Tech builds apps — and supplies, hosts and looks after everything around them. One partner, one accountable company, for schools, campuses, public offices and businesses.',
                id: 'Myst Tech membangun aplikasi — sekaligus mengadakan, meng-hosting, dan merawat semua yang ada di sekitarnya. Satu mitra, satu perusahaan yang bertanggung jawab, untuk sekolah, kampus, instansi, dan perusahaan.',
              })}
            </p>
          </motion.div>
          <motion.p {...reveal} transition={{ duration: 0.6, delay: 0.1 }} className="font-body text-sm text-warmMuted md:text-right">
            <span className="font-semibold text-warmInk">{company.legalName}</span>
            <br />
            {t({ en: `Registered in OSS · ${kbli.length} business lines (KBLI)`, id: `Terdaftar di OSS · ${kbli.length} bidang usaha (KBLI)` })}
          </motion.p>
        </div>

        {/* The board */}
        <motion.div {...reveal} transition={{ duration: 0.5 }} className="mt-12 overflow-hidden rounded-3xl border border-warmLine bg-warmBg">
          <div className="flex items-center justify-between border-b border-warmLine px-6 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-warmMuted md:px-8">
            <span>{t({ en: 'Services · one thread', id: 'Layanan · satu benang merah' })}</span>
            <span className="hidden sm:inline">{t({ en: 'As listed in our NIB', id: 'Sesuai NIB' })}</span>
          </div>
          <ol ref={listRef} className="relative">
            {/* Benang merah: a vermilion thread through every row's number */}
            <motion.span
              aria-hidden
              initial={{ scaleY: reduce ? 1 : 0 }}
              animate={{ scaleY: reduce || listInView ? 1 : 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ originY: 0 }}
              className="pointer-events-none absolute bottom-10 left-[calc(1.25rem+1.125rem-1px)] top-10 w-0.5 bg-warmPeach/60 md:left-[calc(1.75rem+1.125rem-1px)]"
            />
            {services.map((s, i) => (
              <ServiceRow key={s.id} s={s} n={i + 1} />
            ))}
          </ol>
        </motion.div>

        {/* One project that touches every service */}
        <motion.div {...reveal} transition={{ duration: 0.5 }} className="mt-8 rounded-3xl border border-dashed border-warmLine p-6 md:p-8">
          <p className="font-body text-xs font-semibold uppercase tracking-widest text-warmMuted">{t(serviceStory.title)}</p>
          <ol className="mt-5 flex flex-col gap-3 md:flex-row md:items-stretch md:gap-0">
            {serviceStory.steps.map((step, i) => (
              <li key={step.service} className="flex items-center md:flex-1">
                <div className="flex flex-1 items-center gap-3 rounded-2xl bg-warmBg px-4 py-3">
                  <span className="font-body text-xs font-bold tabular-nums text-warmPeach">{numberOf(step.service)}</span>
                  <span className="font-body text-sm font-semibold leading-snug">{t(step.text)}</span>
                </div>
                {i < serviceStory.steps.length - 1 && <span aria-hidden className="hidden h-0.5 w-4 shrink-0 bg-warmPeach/60 md:block" />}
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}

export default ServicesHub;
