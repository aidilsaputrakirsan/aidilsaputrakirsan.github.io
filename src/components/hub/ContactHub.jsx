/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';
import { FiMail, FiArrowUpRight, FiCheck, FiChevronDown } from 'react-icons/fi';
import { useLang } from '../../i18n/LangContext';
import { company, kbli, registrationLine, mailtoQuote } from '../../data/company';

// Company contact = the official email only (no personal WhatsApp/Instagram on the
// company site). Includes the legal box (NIB + KBLI) that procurement teams look for.
const checklist = [
  { en: 'Organisation name & contact person', id: 'Nama instansi/perusahaan & narahubung' },
  { en: 'What you need (items, quantity, specs)', id: 'Kebutuhan (barang/layanan, jumlah, spesifikasi)' },
  { en: 'Deadline & delivery location', id: 'Tenggat & lokasi pengiriman' },
];

function ContactHub() {
  const { t } = useLang();
  return (
    <section id="kontak" className="bg-warmBg py-20 text-warmInk md:py-28">
      <div className="container mx-auto max-w-[1100px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] bg-warmInk px-7 py-12 text-warmBg shadow-soft-lg md:px-14 md:py-16"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-warmPeach opacity-40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-warmSky opacity-30 blur-3xl" />

          <div className="relative grid grid-cols-1 gap-10 md:grid-cols-5">
            <div className="md:col-span-3">
              <span className="font-body text-sm font-semibold uppercase tracking-widest text-warmPeach">{t({ en: 'Contact', id: 'Kontak' })}</span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
                {t({ en: 'Need a quote or a demo?', id: 'Butuh penawaran atau demo?' })}
              </h2>
              <p className="mt-4 max-w-lg font-body text-lg leading-relaxed opacity-80">
                {t({
                  en: 'Procurement, hosting, apps or consulting — send your needs to our official email. Quotes are issued in the company’s name.',
                  id: 'Pengadaan, hosting, aplikasi, atau konsultansi — kirim kebutuhan Anda ke email resmi kami. Penawaran diterbitkan atas nama perusahaan.',
                })}
              </p>

              <a
                href={mailtoQuote(company.brand)}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-warmPeach px-7 py-3.5 font-body font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5"
              >
                <FiMail /> {company.email} <FiArrowUpRight />
              </a>

              <p className="mt-8 font-body text-xs font-semibold uppercase tracking-widest opacity-60">
                {t({ en: 'To speed things up, include', id: 'Agar cepat diproses, sertakan' })}
              </p>
              <ul className="mt-3 space-y-2">
                {checklist.map((c) => (
                  <li key={c.en} className="flex items-start gap-2 font-body text-sm opacity-85">
                    <FiCheck className="mt-0.5 shrink-0 text-warmPeach" /> {t(c)}
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal identity — what procurement checks first */}
            <div className="self-start rounded-2xl border border-warmBg/15 p-5 font-body text-sm md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-widest opacity-60">{t({ en: 'Legal entity', id: 'Badan usaha' })}</p>
              <p className="mt-2 font-display text-lg font-bold">{company.legalName}</p>
              <dl className="mt-3 space-y-1.5 opacity-85">
                {registrationLine() && (
                  <div className="flex gap-2">
                    <dt className="w-16 shrink-0 opacity-60">{t({ en: 'Reg.', id: 'Registrasi' })}</dt>
                    <dd>{registrationLine()}</dd>
                  </div>
                )}
                <div className="flex gap-2">
                  <dt className="w-16 shrink-0 opacity-60">{t({ en: 'Office', id: 'Domisili' })}</dt>
                  <dd>{company.address || company.city}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-16 shrink-0 opacity-60">Email</dt>
                  <dd className="break-all">{company.email}</dd>
                </div>
              </dl>
              <details className="group mt-4 border-t border-warmBg/15 pt-3">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold opacity-85 hover:opacity-100">
                  {t({ en: `${kbli.length} business lines (KBLI)`, id: `${kbli.length} bidang usaha (KBLI)` })}
                  <FiChevronDown className="transition-transform group-open:rotate-180" />
                </summary>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed opacity-75">
                  {kbli.map((k) => (
                    <li key={k.code} className="flex gap-2">
                      <span className="font-mono">{k.code}</span>
                      <span>{k.name}</span>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactHub;
