import type { Metadata } from 'next'
import { Logo } from '@/components/Logo'
import { RequestCallForm } from '@/components/RequestCallForm'

// Where the conference QR code lands. No menu, no footer, nothing to wander off to:
// one short form, built for a phone.
export const metadata: Metadata = {
  title: "I'm Interested | M&G Telemarketing",
  description: 'Leave your info and Matt or Gino will reach out to set up a time.',
  robots: { index: false },
  alternates: { canonical: '/interested' },
}

export default function Interested() {
  return (
    <main id="main" className="mx-auto flex min-h-dvh max-w-xl flex-col px-4 pb-10 pt-8 sm:justify-center sm:px-6 sm:py-14">
      <div className="flex items-center gap-3">
        <Logo size={44} />
        <span className="plate-label text-muted">M&amp;G Telemarketing</span>
      </div>

      <h1 className="mt-7 text-[clamp(2.75rem,11vw,4.25rem)]">Let&apos;s talk.</h1>
      <p className="mt-3 text-lg text-muted">
        Leave your info and Matt or Gino will reach out to set up a time. It takes about a minute.
      </p>

      {/* The operator's call ticket, same as the main site. */}
      <div className="mt-8 overflow-hidden rounded-[10px] shadow-[0_30px_60px_rgb(0_0_0/0.5)]">
        <div className="ivory flex items-center justify-between px-5 py-3 sm:px-8">
          <span className="plate-label">I&apos;m interested</span>
          <span className="lamp" data-on="amber" aria-hidden="true" />
        </div>
        <div className="panel-inset border-t-0 p-5 sm:p-8">
          <RequestCallForm short />
        </div>
      </div>
    </main>
  )
}
