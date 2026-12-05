import type { Metadata } from 'next'
import Link from 'next/link'

import { cepCalendar } from '@/lib/election-calendar'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Election Timeline',
  description: "Key dates in Haiti's official 2026-2027 electoral calendar.",
}

const timelineItems = [
  {
    date: 'September-December 2024',
    title: 'Provisional Electoral Council Reconstituted',
    description:
      'Seven members of a new Provisional Electoral Council (CEP) were appointed in September and sworn in in October. The final two members joined in December, completing the nine-member body.',
    category: 'Institution',
  },
  {
    date: 'March 2-12, 2026',
    title: 'Political Parties Registered',
    description:
      'The CEP accepted political-party registrations. On July 9, it published its definitive review: 316 parties were approved and four were not approved.',
    category: 'Completed',
  },
  {
    date: 'June 2, 2026',
    title: 'Revised Electoral Decree Adopted',
    description:
      'A new electoral decree established the legal framework for the process. A decree adopted July 2 later amended some provisions.',
    category: 'Legal Framework',
  },
  {
    date: 'July 20, 2026',
    title: 'Voter Registration Opened',
    description:
      "The CEP launched registration on the electoral roll. Check the CEP’s latest notices for current registration centers and instructions.",
    category: 'Completed milestone',
  },
  {
    date: 'October 6, 2026',
    title: 'Electoral Decree Revised',
    description: 'The revised electoral decree provided the basis for the new calendar.',
    category: 'Legal Framework',
  },
  {
    date: 'October 28, 2026',
    title: 'Revised 2026–2027 Calendar Published',
    description: 'The CEP published the calendar that supersedes its earlier voting schedule.',
    category: 'Official Update',
  },
  {
    date: cepCalendar.nationalFilingDeadline,
    title: 'National Candidate Documents Due',
    description:
      'Deadline for presidential, Senate, and Chamber of Deputies candidates to submit their documents. This is not a voter registration deadline.',
    category: 'Candidate filing',
    pending: true,
  },
  {
    date: cepCalendar.localFilingDeadline,
    title: 'Local Candidate Documents Due',
    description:
      'Deadline for local candidates to finalize online registration and submit their documents to the relevant electoral offices.',
    category: 'Candidate filing',
    pending: true,
  },
  {
    date: cepCalendar.voterRegistrationDeadline,
    title: 'Scheduled Voter Registration Deadline',
    description:
      'The CEP calendar schedules the close of voter registration and of the electoral register for this date. Check current CEP instructions for registration locations and hours.',
    category: 'Voter registration',
    pending: true,
  },
  {
    date: cepCalendar.firstRound,
    title: 'First-Round Election',
    description: 'First round of presidential and legislative elections.',
    category: 'Scheduled election',
    pending: true,
  },
  {
    date: cepCalendar.secondRound,
    title: 'Second Round and Local Elections',
    description:
      'Presidential and legislative runoffs where required, and elections for local authorities.',
    category: 'Scheduled election',
    pending: true,
  },
  {
    date: cepCalendar.finalResults,
    title: 'Final Results',
    description: 'Scheduled publication of the final election results.',
    category: 'Scheduled results',
    pending: true,
  },
]

export default function TimelinePage() {
  return (
    <div className="container max-w-3xl py-12 md:py-20">
      <div className="mb-10">
        <div className="mb-4 text-sm font-medium text-muted-foreground">
          Updated {cepCalendar.updated}
        </div>
        <h1 className="font-heading text-4xl font-bold">Election Timeline</h1>
        <p className="mt-3 text-muted-foreground">
          Key milestones in Haiti&apos;s official 2026-2027 electoral calendar, including operations
          already underway and dates announced by the Conseil électoral provisoire (CEP).
        </p>
      </div>

      <div className="mb-10 rounded-lg border border-amber-500/30 bg-amber-500/5 p-5">
        <h2 className="font-semibold">The schedule has changed</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The earlier December 2026 voting date is no longer current. The CEP now schedules
          the first presidential and legislative round for <strong>{cepCalendar.firstRound}</strong>{' '}
          and the second round and local elections for <strong>{cepCalendar.secondRound}</strong>.
          The December 2026 deadlines below apply to candidates filing paperwork, not to voters.
        </p>
      </div>

      <div className="relative space-y-0 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-border">
        {timelineItems.map((item) => (
          <div key={`${item.date}-${item.title}`} className="relative pb-10 pl-12">
            <div
              className={cn(
                'absolute left-2.5 top-1 size-3 -translate-x-1/2 rounded-full border-2 border-background',
                item.pending ? 'bg-muted-foreground/40' : 'bg-primary'
              )}
            />
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-semibold">{item.title}</span>
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 text-xs font-medium',
                  item.pending ? 'bg-muted text-muted-foreground' : 'bg-primary/10 text-primary'
                )}
              >
                {item.category}
              </span>
            </div>
            <p className="mt-0.5 text-sm font-medium text-muted-foreground">{item.date}</p>
            <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-lg border p-4 text-sm text-muted-foreground">
        <p>
          This timeline is based primarily on the CEP&apos;s official calendar and public notices.
          Dates may change if the CEP issues a new calendar.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={cepCalendar.calendarUrl}
          >
            Official 2026-2027 calendar
          </a>
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={cepCalendar.votingDatesUrl}
          >
            CEP voting dates
          </a>
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={cepCalendar.filingNoticeUrl}
          >
            CEP candidate filing deadlines
          </a>
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={cepCalendar.voterRegistrationSourceUrl}
          >
            CEP voter registration schedule
          </a>
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={cepCalendar.updatesUrl}
          >
            Latest CEP notices
          </a>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/eligibility" className={cn(buttonVariants(), 'w-fit')}>
          Check Eligibility
        </Link>
        <Link href="/resources" className={cn(buttonVariants({ variant: 'outline' }), 'w-fit')}>
          Resources
        </Link>
      </div>
    </div>
  )
}
