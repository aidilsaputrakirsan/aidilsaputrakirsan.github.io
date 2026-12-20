/* eslint-disable no-unused-vars */
// Company video (#video). A dark, cinematic panel that opens with a circle wipe as
// it scrolls in — the transition the video itself uses between scenes.
// Nothing is downloaded until play is pressed (poster image only). Chapters seek;
// other parts of the page (hero button, service stills) call playVideoAt(seconds).
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';
import { companyVideo, formatTime } from '../../data/video';
import { company } from '../../data/company';
import { useLang } from '../../i18n/LangContext';

const INK = '#16100D'; // the video's warm black — fixed, same in light and dark theme
const CREAM = '#F3EEE4';

function VideoHub() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const pendingSeek = useRef(0);
  const [started, setStarted] = useState(false);
  const [now, setNow] = useState(0);

  // Circle wipe: grows from a dot to the full panel while the section scrolls in.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'start 0.3'] });
  const clip = useTransform(scrollYProgress, [0, 1], ['circle(6% at 50% 50%)', 'circle(110% at 50% 50%)']);

  // Called synchronously inside a click, so browsers (iOS Safari included) allow
  // playback with sound. Before metadata exists a seek is ignored, so it waits.
  const playFrom = (at) => {
    const v = videoRef.current;
    if (!v) return;
    if (v.readyState >= 1) v.currentTime = at;
    else pendingSeek.current = at;
    setStarted(true);
    v.play().catch(() => {});
  };

  // Requests from elsewhere on the page (hero button, service stills)
  useEffect(() => {
    const onPlay = (e) => {
      sectionRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      playFrom(e.detail?.at ?? 0);
    };
    window.addEventListener('play-company-video', onPlay);
    return () => window.removeEventListener('play-company-video', onPlay);
  });

  const chapterIndex = companyVideo.chapters.reduce((acc, c, i) => (now >= c.at - 0.2 ? i : acc), 0);

  return (
    <section id="video" ref={sectionRef} className="relative bg-warmBg px-3 py-10 sm:px-6 md:py-16">
      <motion.div
        style={{ clipPath: reduce ? 'none' : clip, background: INK, color: CREAM }}
        className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[2rem] px-5 py-12 sm:px-10 md:py-16"
      >
        {/* warm glow + star dust, as in the video's dark scenes */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(60% 55% at 50% 40%, rgba(196,61,43,0.28), transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(rgba(243,238,228,0.5) 1px, transparent 1px), radial-gradient(rgba(226,88,63,0.55) 1px, transparent 1px)',
            backgroundSize: '46px 46px, 73px 73px',
            backgroundPosition: '0 0, 23px 31px',
          }}
        />

        <div className="relative">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="font-body text-sm font-semibold uppercase tracking-widest text-[#E2583F]">
                {t({ en: 'Company profile', id: 'Profil perusahaan' })} · {formatTime(companyVideo.duration)}
              </span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
                {t({ en: `${company.brand} in 75 seconds.`, id: `${company.brand} dalam 75 detik.` })}
              </h2>
            </div>
            <p className="max-w-sm font-body text-sm leading-relaxed opacity-70 md:text-right">
              {t({
                en: 'Custom systems, AI, servers, procurement and our own apps — the whole thread in one short film.',
                id: 'Sistem custom, AI, server, pengadaan, hingga aplikasi kami — seluruh benang merahnya dalam satu film pendek.',
              })}
            </p>
          </div>

          {/* Player */}
          <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl bg-black shadow-[0_30px_80px_-30px_rgba(196,61,43,0.55)] ring-1 ring-white/10">
            {/* Always in the DOM so play() can run inside the click; preload="none"
                means nothing is fetched until then. */}
            <video
              ref={videoRef}
              className="h-full w-full"
              controls={started}
              playsInline
              preload="none"
              poster={companyVideo.poster}
              onLoadedMetadata={(e) => {
                if (pendingSeek.current) e.currentTarget.currentTime = pendingSeek.current;
                pendingSeek.current = 0;
              }}
              onTimeUpdate={(e) => setNow(e.currentTarget.currentTime)}
            >
              {companyVideo.sources.map((s) => (
                <source key={s.src} src={s.src} type={s.type} media={s.media} />
              ))}
            </video>
            {!started && (
              <button
                type="button"
                onClick={() => playFrom(0)}
                aria-label={t({ en: 'Play the company video', id: 'Putar video profil perusahaan' })}
                className="group absolute inset-0 h-full w-full"
              >
                <img src={companyVideo.poster} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                {/* Play control sits bottom-left so the poster's wordmark stays readable */}
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-3 rounded-full bg-[#E2583F] py-2 pl-2 pr-5 font-body text-sm font-semibold text-white shadow-2xl transition-transform group-hover:scale-105 md:bottom-6 md:left-6 md:text-base">
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/20 md:h-12 md:w-12">
                    {!reduce && <span className="absolute inset-0 animate-ping rounded-full bg-white/25" />}
                    <FiPlay className="ml-0.5 text-lg md:text-xl" />
                  </span>
                  {t({ en: 'Play', id: 'Putar' })} · {formatTime(companyVideo.duration)}
                  <span className="hidden font-normal opacity-80 sm:inline">· {t({ en: 'with sound', id: 'dengan suara' })}</span>
                </span>
              </button>
            )}
          </div>

          {/* Chapters */}
          <ol className="mt-5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" aria-label={t({ en: 'Chapters', id: 'Bab video' })}>
            {companyVideo.chapters.map((c, i) => {
              const on = started && i === chapterIndex;
              return (
                <li key={c.at} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => playFrom(c.at)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-body text-xs font-semibold transition-colors ${
                      on ? 'border-[#E2583F] bg-[#E2583F] text-white' : 'border-white/15 text-[#F3EEE4]/80 hover:border-[#E2583F] hover:text-white'
                    }`}
                  >
                    <span className="tabular-nums opacity-70">{formatTime(c.at)}</span>
                    {t(c.label)}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </motion.div>
    </section>
  );
}

export default VideoHub;
