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
    title: lang === 'ht' ? 'Poukisa eleksyon sa a enpòtan' : 'Why This Election Matters',
    description: lang === 'ht' ? 'Poukisa pwosesis elektoral Ayiti 2026–2027 la enpòtan ak sa dènye avi KEP yo vle di.' : "Why Haiti's 2026-2027 electoral process matters and what the latest CEP updates mean.",
  }
}

export default function WhyThisElectionMattersPage({ params: { lang } }: Props) {
  const tr = (en: string, ht: string) => lang === 'ht' ? ht : en
  const date = (value: string) => localizeCepDate(value, lang)
  return (
    <article className="container max-w-3xl py-12 md:py-20">
      <header className="mb-12">
        <div className="mb-4 text-sm font-medium text-muted-foreground">
          {tr('Calendar updated', 'Kalandriye mete ajou')} {date(cepCalendar.updated)}
        </div>
        <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl">
          {tr("Why This Election Matters", "Poukisa eleksyon sa a enpòtan")}
        </h1>
        <p className="mt-4 text-xl leading-relaxed text-muted-foreground">
            {tr("Haiti is preparing for its first national vote in a decade. The CEP's new calendar makes the path more concrete, but security, funding, and public trust will determine whether the process succeeds.", "Ayiti ap prepare pou premye vòt nasyonal li nan yon deseni. Nouvo kalandriye KEP a rann etap yo pi klè, men sekirite, finansman ak konfyans piblik la pral detèmine si pwosesis la reyisi.")}
          </p>
      </header>

      <div className="prose prose-slate max-w-none space-y-8 dark:prose-invert">
        <section>
          <h2>{tr("A Decade Without National Elections", "Yon deseni san eleksyon nasyonal")}</h2>
          <p>
            {tr("Haiti's last national election cycle began in 2015. After the initial presidential result was annulled amid allegations of fraud and irregularities, a rerun was held in 2016. Jovenel Moïse won that vote and took office in 2017.", "Dènye sik eleksyon nasyonal Ayiti a te kòmanse an 2015. Apre yo te anile premye rezilta prezidansyèl la akoz akizasyon fwod ak iregilarite, yo te fè eleksyon an ankò an 2016. Jovenel Moïse te genyen vòt sa a epi li te pran fonksyon li an 2017.")}
          </p>
          <p>
            {tr("No subsequent national elections renewed the country's elected institutions. As mandates expired, Haiti was left without a functioning national legislature and with many local offices vacant or managed through interim appointments. Moïse's assassination on July 7, 2021 deepened the institutional crisis, and national authority has since remained in transitional, unelected hands.", "Pa t gen lòt eleksyon nasyonal pou renouvle enstitisyon eli yo. Lè manda yo te fini, Ayiti te rete san yon palman nasyonal ki fonksyone, epi anpil pòs lokal te vid oswa anba responsablite moun ki nonmen pou yon tan. Asasina Moïse 7 jiyè 2021 te agrave kriz enstitisyonèl la, epi pouvwa nasyonal la rete nan men otorite tranzisyon ki pa eli.")}
          </p>
          <p>
            {tr("The 2026-2027 process is therefore not a routine election. It is an attempt to restore representative institutions after years without nationally elected government.", "Se poutèt sa pwosesis 2026–2027 la pa yon eleksyon òdinè. Li se yon tantativ pou retabli enstitisyon reprezantatif apre plizyè ane san yon gouvènman nasyonal eli.")}
          </p>
        </section>

        <section>
          <h2>{tr("What Has Changed", "Sa ki chanje")}</h2>
          <p>
            {tr("The CEP published a revised electoral calendar on October 28, 2026, following the revised electoral decree of October 6. It supersedes the earlier schedule for voting in December 2026.", "KEP te pibliye yon kalandriye elektoral revize 28 oktòb 2026, apre dekrè elektoral revize 6 oktòb la. Li ranplase ansyen dat vòt desanm 2026 yo.")}
          </p>
          <p>
            {tr('The first round of presidential and legislative elections is scheduled for', 'Premye tou eleksyon prezidansyèl ak lejislatif yo prevwa pou')}{' '}
            <strong>{date(cepCalendar.firstRound)}</strong>. {tr('The second round, where required, and local elections are scheduled for', 'Dezyèm tou a, kote sa nesesè, ak eleksyon lokal yo prevwa pou')} <strong>{date(cepCalendar.secondRound)}</strong>. {tr('The CEP schedules publication of final results for', 'KEP prevwa pibliye rezilta definitif eleksyon yo nan dat')} {date(cepCalendar.finalResults)}.
          </p>
          <p>
            {tr('The national candidate document-filing deadline was', 'Dat limit pou kandida nasyonal yo depoze dokiman yo se te')} {date(cepCalendar.nationalFilingDeadline)}. {tr('The December 27 CEP notice sets two separate deadlines for local candidates:', 'Avi KEP 27 desanm nan fikse de dat limit diferan pou kandida lokal yo:')}
          </p>
          <ul>
            <li><strong>{date(cepCalendar.localRegistrationDeadline)}</strong>: {tr('complete online registration', 'fin enskri sou entènèt')}</li>
            <li><strong>{date(cepCalendar.localDocumentsDeadline)}</strong>: {tr('submit supporting documents', 'depoze dokiman dosye kandidati yo')}</li>
          </ul>
          <p>
            {tr('These are candidate deadlines, not voter registration deadlines.', 'Dat sa yo se dat limit pou kandida yo, se pa dat limit pou enskripsyon elektè yo.')}{' '}
            <a href={cepCalendar.localFilingNoticeUrl}>{tr('Read the official CEP notice', 'Li avi ofisyèl KEP a')}</a>.
          </p>
          <p>
            {tr('On', 'Nan dat')} {date(cepCalendar.nationalPreliminaryListPublished)}, {tr('the CEP published preliminary lists of candidates for president, Senate and Chamber of Deputies. These are not the definitive lists.', 'KEP pibliye lis preliminè kandida pou prezidans, Sena ak Chanm Depite a. Se pa lis definitif yo.')}{' '}
            <a href={cepCalendar.nationalPreliminaryListUrl}>{tr('View the official preliminary lists', 'Gade lis preliminè ofisyèl yo')}</a>.
          </p>
        </section>

        <section>
          <h2>{tr("What Is at Stake", "Sa ki an jwèt")}</h2>
          <p>
            {tr("The election will shape the presidency, the legislature, and local government. More fundamentally, it will test whether Haiti can rebuild institutions that answer to voters and create a lawful basis for governing through the country's security, humanitarian, and economic crises.", "Eleksyon an pral detèmine konpozisyon prezidans lan, palman an ak gouvènman lokal yo. Li pral sitou montre si Ayiti ka rebati enstitisyon ki rann elektè yo kont epi tabli yon baz legal pou gouvène pandan kriz sekirite, imanitè ak ekonomik peyi a.")}
          </p>
          <p>
            {tr("A credible process could provide:", "Yon pwosesis kredib ta ka pèmèt:")}
          </p>
          <ul>
            <li>{tr("Elected national and local authorities with a popular mandate", "Otorite nasyonal ak lokal eli ki gen yon manda popilè")}</li>
            <li>{tr("A restored legislature able to exercise representation and oversight", "Yon palman retabli ki kapab reprezante popilasyon an ak egzèse sipèvizyon")}</li>
            <li>{tr("A constitutional path away from prolonged transitional rule", "Yon chemen konstitisyonèl pou soti nan yon tranzisyon ki dire twò lontan")}</li>
            <li>{tr("A stronger basis for public accountability and international cooperation", "Yon baz pi solid pou moun ki nan pouvwa rann kont ak pou koperasyon entènasyonal")}</li>
          </ul>
          <p>
            {tr("Credibility depends on more than holding a vote. Voters and candidates must be able to participate safely, election administration must be impartial, and results must be transparent and open to lawful challenge.", "Kredibilite pa depann sèlman de òganize yon vòt. Elektè ak kandida yo dwe kapab patisipe an sekirite, administrasyon elektoral la dwe san patipri, epi rezilta yo dwe transparan ak posiblite pou konteste yo selon lalwa.")}
          </p>
        </section>

        <section>
          <h2>{tr("The Calendar Is Official, but Conditional", "Kalandriye a ofisyèl, men li ka chanje")}</h2>
          <p>
            {tr("The CEP calendar sets the official schedule, not a guarantee. Consult the CEP’s latest notices before making plans, since dates and voting procedures can change.", "Kalandriye KEP a bay dat ofisyèl yo, men li pa yon garanti. Konsilte dènye avi KEP yo anvan ou fè plan, paske dat ak pwosedi vòt yo ka chanje.")}
          </p>
        </section>

        <section>
          <h2>{tr("Voter Registration and the Diaspora", "Enskripsyon elektè yo ak dyaspora a")}</h2>
          <p>
            {tr('The CEP says a voter must be at least 18, be registered on the electoral roll, hold a national identification card (CIN), and retain full civil and political rights. The CEP calendar schedules voter registration to close on', 'KEP di yon elektè dwe gen omwen 18 an, enskri sou lis elektoral la, gen yon kat idantifikasyon nasyonal (CIN), epi konsève tout dwa sivil ak politik li. Kalandriye KEP a prevwa fèmen enskripsyon elektè yo nan dat')}{' '}
            <strong>{date(cepCalendar.voterRegistrationDeadline)}</strong>. {tr("Consult the CEP's latest notices for current registration centers and procedures.", 'Konsilte dènye avi KEP yo pou konnen sant enskripsyon ak pwosedi aktyèl yo.')}
          </p>
          <p>
            {tr("Haitians abroad remain deeply connected to the country through family, civic life, investment, and remittances. However, citizenship alone should not be treated as confirmation that a person can vote from abroad. If you live abroad, consult the CEP for any applicable instructions on registration, required documents, and where a ballot may be cast.", "Ayisyen aletranje rete konekte ak peyi a atravè fanmi, lavi sivik, envestisman ak transfè lajan. Men, sitwayènte poukont li pa konfime yon moun ka vote depi aletranje. Si w ap viv aletranje, konsilte KEP pou enstriksyon ki aplikab sou enskripsyon, dokiman ki nesesè ak kote ou ka vote.")}
          </p>
        </section>

        <section>
          <h2>{tr("A Note on Partisanship", "Yon nòt sou pati politik yo")}</h2>
          <p>
            {tr("Vwa is a nonpartisan platform. We do not endorse any candidate, party, or political faction. Our purpose is to make official civic information easier to understand so that Haitians can make their own informed decisions.", "Vwa se yon platfòm ki pa pran pati politik. Nou pa sipòte okenn kandida, pati oswa gwoup politik. Objektif nou se rann enfòmasyon sivik ofisyèl pi fasil pou konprann, pou Ayisyen ka pran pwòp desizyon yo ak bon enfòmasyon.")}
          </p>
        </section>
      </div>

      <div className="mt-12 flex flex-col gap-4 sm:flex-row">
        <Link href={`/${lang}/eligibility`} className={cn(buttonVariants(), 'w-full sm:w-auto')}>
          {tr("Check Your Eligibility", "Tcheke si ou kalifye")}
        </Link>
        <Link
          href={`/${lang}/timeline`}
          className={cn(buttonVariants({ variant: 'outline' }), 'w-full sm:w-auto')}
        >
          {tr("View the Election Timeline", "Gade kalandriye elektoral la")}
        </Link>
      </div>

      <div className="mt-8 rounded-lg border border-muted-foreground/20 p-4 text-xs text-muted-foreground">
        <p>
          {tr('Calendar information updated', 'Enfòmasyon sou kalandriye a mete ajou')} {date(cepCalendar.updated)}. {tr('Election dates and procedures may change.', 'Dat ak pwosedi elektoral yo ka chanje.')}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={cepCalendar.calendarUrl}
          >
            {tr("Official CEP calendar", "Kalandriye ofisyèl KEP")}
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
    </article>
  )
}
