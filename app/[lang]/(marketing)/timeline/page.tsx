import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'

import type { SiteLang } from '@/types'
import { cepCalendar, localizeCepDate } from '@/lib/election-calendar'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

type Props = { params: { lang: SiteLang } }

export function generateMetadata({ params: { lang } }: Props): Metadata {
  return {
    title: lang === 'ht' ? 'Kalandriye elektoral' : 'Election Timeline',
    description: lang === 'ht' ? 'Dat enpòtan nan kalandriye elektoral ofisyèl Ayiti 2026–2027.' : "Key dates in Haiti's official 2026-2027 electoral calendar.",
  }
}

export default function TimelinePage({ params: { lang } }: Props) {
  const tr = (en: string, ht: string) => lang === 'ht' ? ht : en
  const timelineItems: Array<{ date: string; title: string; description: string; category: string; pending: boolean; source?: string }> = [
    {
      date: tr("September-December 2024", "Septanm–desanm 2024"),
      title: tr("Provisional Electoral Council Reconstituted", "Konsèy elektoral pwovizwa a rekonstitye"),
      description: tr("Seven members of a new Provisional Electoral Council (CEP) were appointed in September and sworn in in October. The final two members joined in December, completing the nine-member body.", "Sèt manm nouvo Konsèy elektoral pwovizwa a (KEP) te nonmen nan mwa septanm epi yo te prete sèman nan mwa oktòb. De dènye manm yo te antre nan mwa desanm, sa ki te konplete nèf manm konsèy la."),
      category: tr("Institution", "Enstitisyon"),
      pending: false,
    },
    {
      date: tr("March 2-12, 2026", "2–12 mas 2026"),
      title: tr("Political Parties Registered", "Pati politik yo enskri"),
      description: tr("The CEP accepted political-party registrations. On July 9, it published its definitive review: 316 parties were approved and four were not approved.", "KEP te resevwa enskripsyon pati politik yo. 9 jiyè, li te pibliye rezilta final verifikasyon an: 316 pati te apwouve, kat pa t apwouve."),
      category: tr("Completed", "Fini"),
      pending: false,
    },
    {
      date: localizeCepDate("June 2, 2026", lang),
      title: tr("Revised Electoral Decree Adopted", "Dekrè elektoral revize a adopte"),
      description: tr("A new electoral decree established the legal framework for the process. A decree adopted July 2 later amended some provisions.", "Yon nouvo dekrè elektoral te etabli kad legal pwosesis la. Yon dekrè ki te adopte 2 jiyè te modifye kèk dispozisyon apre sa."),
      category: tr("Legal Framework", "Kad legal"),
      pending: false,
    },
    {
      date: localizeCepDate("July 20, 2026", lang),
      title: tr("Voter Registration Opened", "Enskripsyon elektè yo kòmanse"),
      description: tr("The CEP launched registration on the electoral roll. Check the CEP’s latest notices for current registration centers and instructions.", "KEP te lanse enskripsyon sou lis elektoral la. Konsilte dènye avi KEP yo pou konnen sant enskripsyon ak enstriksyon aktyèl yo."),
      category: tr("Completed milestone", "Etap ki fini"),
      pending: false,
    },
    {
      date: localizeCepDate("October 6, 2026", lang),
      title: tr("Electoral Decree Revised", "Dekrè elektoral la revize"),
      description: tr("The revised electoral decree provided the basis for the new calendar.", "Dekrè elektoral revize a sèvi kòm baz nouvo kalandriye a."),
      category: tr("Legal Framework", "Kad legal"),
      pending: false,
    },
    {
      date: localizeCepDate("October 28, 2026", lang),
      title: tr("Revised 2026–2027 Calendar Published", "Kalandriye revize 2026–2027 la pibliye"),
      description: tr("The CEP published the calendar that supersedes its earlier voting schedule.", "KEP te pibliye kalandriye ki ranplase ansyen dat eleksyon yo."),
      category: tr("Official Update", "Mizajou ofisyèl"),
      pending: false,
    },
    {
      date: localizeCepDate(cepCalendar.nationalFilingDeadline, lang),
      title: tr("National Candidate Documents Due", "Dat limit pou dokiman kandida nasyonal yo"),
      description: tr("The deadline for presidential, Senate and Chamber of Deputies candidates to submit documents was December 10. This was not a voter registration deadline.", "Dat limit pou kandida pou prezidans, Sena ak Chanm Depite a depoze dokiman yo se te 10 desanm. Se pa t yon dat limit pou enskripsyon elektè yo."),
      category: tr("Candidate filing", "Dosye kandida"),
      pending: false,
    },
    {
      date: localizeCepDate(cepCalendar.nationalPreliminaryListPublished, lang),
      title: tr("National Preliminary Candidate Lists Published", "Lis preliminè kandida nasyonal yo pibliye"),
      description: tr("The CEP published the preliminary lists for president, Senate and Chamber of Deputies. These are not the definitive lists.", "KEP pibliye lis preliminè kandida pou prezidans, Sena ak Chanm Depite a. Se pa lis definitif yo."),
      category: tr("Completed milestone", "Etap ki fini"),
      pending: false,
      source: cepCalendar.nationalPreliminaryListUrl,
    },
    {
      date: localizeCepDate(cepCalendar.nationalDefinitiveListScheduled, lang),
      title: tr("Scheduled Definitive National Candidate Lists", "Dat prevwa pou lis definitif kandida nasyonal yo"),
      description: tr("The amended calendar schedules publication of definitive national candidate lists. Check the latest CEP notices for changes.", "Kalandriye modifye a prevwa piblikasyon lis definitif kandida nasyonal yo. Konsilte dènye avi KEP yo pou nenpòt chanjman."),
      category: tr("Scheduled milestone", "Etap ki prevwa"),
      pending: true,
      source: cepCalendar.amendedCalendarUrl,
    },
    {
      date: localizeCepDate(cepCalendar.localRegistrationDeadline, lang),
      title: tr("Local Candidate Online Registration Deadline", "Dat limit enskripsyon sou entènèt pou kandida lokal yo"),
      description: tr("Local candidates must complete online registration by this date, according to the December 27 CEP notice. This is not a voter registration deadline.", "Dapre avi KEP 27 desanm nan, kandida pou pòs lokal yo dwe fin enskri sou entènèt anvan dat sa a oswa nan dat sa a. Se pa yon dat limit pou enskripsyon elektè yo."),
      category: tr("Candidate registration", "Enskripsyon kandida"),
      pending: true,
      source: cepCalendar.localFilingNoticeUrl,
    },
    {
      date: localizeCepDate(cepCalendar.localDocumentsDeadline, lang),
      title: tr("Local Candidate Supporting Documents Deadline", "Dat limit pou depoze dokiman kandida lokal yo"),
      description: tr("Local candidates must submit supporting documents by this separate deadline. This is not a voter registration deadline.", "Kandida pou pòs lokal yo dwe depoze dokiman dosye kandidati yo anvan dat sa a oswa nan dat sa a. Se pa yon dat limit pou enskripsyon elektè yo."),
      category: tr("Candidate filing", "Dosye kandida"),
      pending: true,
      source: cepCalendar.localFilingNoticeUrl,
    },
    {
      date: localizeCepDate(cepCalendar.voterRegistrationDeadline, lang),
      title: tr("Scheduled Voter Registration Deadline", "Dat limit prevwa pou enskripsyon elektè yo"),
      description: tr("The CEP calendar schedules the close of voter registration and of the electoral register for this date. Check current CEP instructions for registration locations and hours.", "Kalandriye KEP a prevwa fèmen enskripsyon elektè yo ak rejis elektoral la nan dat sa a. Konsilte enstriksyon aktyèl KEP yo pou konnen kote ak lè enskripsyon yo."),
      category: tr("Voter registration", "Enskripsyon elektè"),
      pending: true,
    },
    {
      date: localizeCepDate(cepCalendar.firstRound, lang),
      title: tr("First-Round Election", "Premye tou eleksyon"),
      description: tr("First round of presidential and legislative elections.", "Premye tou eleksyon prezidansyèl ak lejislatif yo."),
      category: tr("Scheduled election", "Eleksyon prevwa"),
      pending: true,
    },
    {
      date: localizeCepDate(cepCalendar.secondRound, lang),
      title: tr("Second Round and Local Elections", "Dezyèm tou ak eleksyon lokal yo"),
      description: tr("Presidential and legislative runoffs where required, and elections for local authorities.", "Dezyèm tou eleksyon prezidansyèl ak lejislatif yo kote sa nesesè, ansanm ak eleksyon pou otorite lokal yo."),
      category: tr("Scheduled election", "Eleksyon prevwa"),
      pending: true,
    },
    {
      date: localizeCepDate(cepCalendar.finalResults, lang),
      title: tr("Final Results", "Rezilta definitif"),
      description: tr("Scheduled publication of the final election results.", "Dat prevwa pou piblikasyon rezilta definitif eleksyon yo."),
      category: tr("Scheduled results", "Rezilta prevwa"),
      pending: true,
    },
  ]
  return (
    <div className="container max-w-3xl py-12 md:py-20">
      <div className="mb-10">
        <div className="mb-4 text-sm font-medium text-muted-foreground">
          {tr('Calendar updated', 'Kalandriye mete ajou')} {localizeCepDate(cepCalendar.updated, lang)}
        </div>
        <h1 className="font-heading text-4xl font-bold">{tr('Election Timeline', 'Kalandriye elektoral')}</h1>
        <p className="mt-3 text-muted-foreground">
          {tr("Key milestones in Haiti's official 2026–2027 electoral calendar, including operations already underway and dates announced by the Conseil électoral provisoire (CEP).", "Etap enpòtan nan kalandriye elektoral ofisyèl Ayiti 2026–2027 la, tankou operasyon ki deja kòmanse ak dat Konsèy elektoral pwovizwa a (KEP) anonse.")}
        </p>
      </div>

      <div className="mb-10 rounded-lg border border-amber-500/30 bg-amber-500/5 p-5">
        <h2 className="font-semibold">{tr('The schedule has changed', 'Kalandriye a chanje')}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {tr('The earlier December 2026 voting date is no longer current. The first presidential and legislative round is scheduled for', 'Ansyen dat eleksyon desanm 2026 la pa valab ankò. Premye tou eleksyon prezidansyèl ak lejislatif yo prevwa pou')} <strong>{localizeCepDate(cepCalendar.firstRound, lang)}</strong>{' '}
          {tr('and the second round and local elections for', 'epi dezyèm tou ak eleksyon lokal yo pou')} <strong>{localizeCepDate(cepCalendar.secondRound, lang)}</strong>.
          {' '}{tr('Local candidate deadlines now fall on two separate dates. These are not voter registration deadlines.', 'Kounye a gen de dat limit diferan pou kandida lokal yo. Se pa dat limit pou enskripsyon elektè yo.')}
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
            {item.source && <a className="mt-2 inline-block text-sm font-medium text-primary underline" href={item.source}>{item.source === cepCalendar.amendedCalendarUrl ? tr('Calendar for the scheduled national list date only; local dates in this PDF are outdated.', 'Kalandriye pou dat prevwa lis nasyonal la sèlman; dat lokal nan PDF sa a pa ajou.') : tr('Official CEP notice', 'Avi ofisyèl KEP')}</a>}
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-lg border p-4 text-sm text-muted-foreground">
        <p>
          {tr("This timeline is based primarily on the CEP's official calendar and public notices. Dates may change if the CEP issues a new calendar.", "Kalandriye sa a baze sitou sou kalandriye ofisyèl ak avi piblik KEP yo. Dat yo ka chanje si KEP pibliye yon nouvo kalandriye.")}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={cepCalendar.calendarUrl}
          >
            {tr("Official 2026-2027 calendar", "Kalandriye ofisyèl 2026–2027")}
          </a>
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={cepCalendar.votingDatesUrl}
          >
            {tr("CEP voting dates", "Dat eleksyon KEP")}
          </a>
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={cepCalendar.filingNoticeUrl}
          >
            {tr("December notice: national filing date only. Note 131 supersedes its local dates.", "Avi desanm nan: pou dat limit kandida nasyonal yo sèlman. Nòt 131 ranplase dat pou kandida lokal yo.")}
          </a>
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={cepCalendar.voterRegistrationSourceUrl}
          >
            {tr("CEP voter registration schedule", "Kalandriye enskripsyon elektè KEP")}
          </a>
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={cepCalendar.updatesUrl}
          >
            {tr("Latest CEP notices", "Dènye avi KEP")}
          </a>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link href={`/${lang}/eligibility`} className={cn(buttonVariants(), 'w-fit')}>
          {tr("Check Eligibility", "Tcheke si ou kalifye")}
        </Link>
        <Link href={`/${lang}/resources`} className={cn(buttonVariants({ variant: 'outline' }), 'w-fit')}>
          {tr("Resources", "Resous")}
        </Link>
      </div>
    </div>
  )
}
