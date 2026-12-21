import { PROOF_STATS, TESTIMONIALS } from '@/lib/site'
import { Section } from './ui'

export function Proof() {
  return (
    <Section className="pt-6 sm:pt-10">
      {/* One engraved plate, not a stats grid */}
      <div className="brass screws flex flex-col items-center gap-3 rounded-[6px] px-8 py-6 text-center sm:flex-row sm:justify-center sm:gap-8" data-reveal>
        {PROOF_STATS.map((s, i) => (
          <p key={s.label} className="flex items-baseline gap-3">
            {i > 0 && <span aria-hidden="true" className="hidden h-6 w-px self-center bg-black/25 sm:block" />}
            <span className="font-display text-3xl font-black uppercase sm:text-4xl">{s.value}</span>
            <span className="plate-label text-[#233044]">{s.label}</span>
          </p>
        ))}
      </div>

      {TESTIMONIALS.length > 0 && (
        <div className="mt-16">
          <p className="plate-label text-brass" data-reveal>
            From the agencies we work for
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr]">
            {TESTIMONIALS.map((t, i) => (
              <figure
                key={t.name}
                data-reveal
                style={{ transitionDelay: `${i * 90}ms` }}
                className={`ivory flex flex-col rounded-[4px] ${i === 0 ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''} ${i > 0 && i === TESTIMONIALS.length - 1 && TESTIMONIALS.length % 2 === 0 ? 'md:col-span-2' : ''}`}
              >
                <div className="flex items-center justify-between border-b border-black/10 px-6 py-3">
                  <span className="plate-label text-[0.72rem] text-ivory-muted">Line {String(i + 1).padStart(2, '0')}</span>
                  <span className="lamp" data-on="green" aria-hidden="true" />
                </div>
                <div className={`flex flex-1 flex-col gap-5 px-6 pt-5 ${t.video ? 'sm:flex-row sm:items-start' : ''}`}>
                  {t.video && (
                    <video
                      className="aspect-[9/16] w-full max-w-[220px] shrink-0 self-center rounded-[4px] bg-black object-cover sm:self-start"
                      controls
                      playsInline
                      preload="none"
                      poster={t.video.poster}
                      aria-label={`${t.name} on working with M&G Telemarketing`}
                    >
                      <source src={t.video.src} type="video/mp4" />
                      {t.video.captions && <track kind="captions" src={t.video.captions} srcLang="en" label="English" />}
                    </video>
                  )}
                  <blockquote className={i === 0 ? 'text-lg leading-relaxed lg:text-[1.2rem]' : 'text-[1.05rem]'}>
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="px-6 pb-6 pt-5">
                  <span className="block font-display text-lg font-extrabold uppercase">{t.name}</span>
                  <span className="text-sm text-ivory-muted">{t.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </Section>
  )
}
