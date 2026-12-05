import type { Metadata } from 'next'
import Link from 'next/link'

import { cepCalendar } from '@/lib/election-calendar'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Why This Election Matters',
  description:
    "Why Haiti's 2026-2027 electoral process matters and what the latest CEP updates mean.",
}

export default function WhyThisElectionMattersPage() {
  return (
    <article className="container max-w-3xl py-12 md:py-20">
      <header className="mb-12">
        <div className="mb-4 text-sm font-medium text-muted-foreground">
          Updated {cepCalendar.updated}
        </div>
        <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl">
          Why This Election Matters
        </h1>
        <p className="mt-4 text-xl leading-relaxed text-muted-foreground">
          Haiti is preparing for its first national vote in a decade. The CEP&apos;s new calendar
          makes the path more concrete, but security, funding, and public trust will determine
          whether the process succeeds.
        </p>
      </header>

      <div className="prose prose-slate max-w-none space-y-8 dark:prose-invert">
        <section>
          <h2>A Decade Without National Elections</h2>
          <p>
            Haiti&apos;s last national election cycle began in 2015. After the initial presidential
            result was annulled amid allegations of fraud and irregularities, a rerun was held in
            2016. Jovenel Moïse won that vote and took office in 2017.
          </p>
          <p>
            No subsequent national elections renewed the country&apos;s elected institutions. As
            mandates expired, Haiti was left without a functioning national legislature and with
            many local offices vacant or managed through interim appointments. Moïse&apos;s
            assassination on July 7, 2021 deepened the institutional crisis, and national authority
            has since remained in transitional, unelected hands.
          </p>
          <p>
            The 2026-2027 process is therefore not a routine election. It is an attempt to restore
            representative institutions after years without nationally elected government.
          </p>
        </section>

        <section>
          <h2>What Has Changed</h2>
          <p>
            The CEP published a revised electoral calendar on October 28, 2026, following the
            revised electoral decree of October 6. It supersedes the earlier schedule for voting
            in December 2026.
          </p>
          <p>
            The first round of presidential and legislative elections is scheduled for{' '}
            <strong>{cepCalendar.firstRound}</strong>. The second round, where required, and local
            elections are scheduled for <strong>{cepCalendar.secondRound}</strong>. The CEP
            schedules publication of final results for {cepCalendar.finalResults}.
          </p>
          <p>
            The December 2026 deadlines are for candidates, not voters. National candidates must
            submit documents by {cepCalendar.nationalFilingDeadline}. Local candidates have until{' '}
            {cepCalendar.localFilingDeadline} to finalize online registration and file their
            documents.
          </p>
        </section>

        <section>
          <h2>What Is at Stake</h2>
          <p>
            The election will shape the presidency, the legislature, and local government. More
            fundamentally, it will test whether Haiti can rebuild institutions that answer to voters
            and create a lawful basis for governing through the country&apos;s security,
            humanitarian, and economic crises.
          </p>
          <p>A credible process could provide:</p>
          <ul>
            <li>Elected national and local authorities with a popular mandate</li>
            <li>A restored legislature able to exercise representation and oversight</li>
            <li>A constitutional path away from prolonged transitional rule</li>
            <li>A stronger basis for public accountability and international cooperation</li>
          </ul>
          <p>
            Credibility depends on more than holding a vote. Voters and candidates must be able to
            participate safely, election administration must be impartial, and results must be
            transparent and open to lawful challenge.
          </p>
        </section>

        <section>
          <h2>The Calendar Is Official, but Conditional</h2>
          <p>
            The CEP calendar sets the official schedule, not a guarantee. Consult the CEP’s
            latest notices before making plans, since dates and voting procedures can change.
          </p>
        </section>

        <section>
          <h2>Voter Registration and the Diaspora</h2>
          <p>
            The CEP says a voter must be at least 18, be registered on the electoral roll, hold a
            national identification card (CIN), and retain full civil and political rights. The CEP
            calendar schedules voter registration to close on{' '}
            <strong>{cepCalendar.voterRegistrationDeadline}</strong>. Consult the CEP&apos;s latest
            notices for current registration centers and procedures.
          </p>
          <p>
            Haitians abroad remain deeply connected to the country through family, civic life,
            investment, and remittances. However, citizenship alone should not be treated as
            confirmation that a person can vote from abroad. If you live abroad, consult the CEP for any applicable instructions on registration,
            required documents, and where a ballot may be cast.
          </p>
        </section>

        <section>
          <h2>A Note on Partisanship</h2>
          <p>
            Vwa is a nonpartisan platform. We do not endorse any candidate, party, or political
            faction. Our purpose is to make official civic information easier to understand so that
            Haitians can make their own informed decisions.
          </p>
        </section>
      </div>

      <div className="mt-12 flex flex-col gap-4 sm:flex-row">
        <Link href="/eligibility" className={cn(buttonVariants(), 'w-full sm:w-auto')}>
          Check Your Eligibility
        </Link>
        <Link
          href="/timeline"
          className={cn(buttonVariants({ variant: 'outline' }), 'w-full sm:w-auto')}
        >
          View the Election Timeline
        </Link>
      </div>

      <div className="mt-8 rounded-lg border border-muted-foreground/20 p-4 text-xs text-muted-foreground">
        <p>
          This page reflects official information available on {cepCalendar.updated}. Election dates and
          procedures may change.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={cepCalendar.calendarUrl}
          >
            Official CEP calendar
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
    </article>
  )
}
