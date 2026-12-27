/** CEP's October 28 calendar and December 1 and 27 candidate-filing notices. */
export const cepCalendar = {
  updated: 'December 27, 2026',
  voterRegistrationDeadline: 'May 20, 2027',
  voterRegistrationSourceUrl:
    'https://cephaiti.ht/wp-content/uploads/2026/10/CALENDRIER-ACTUALISE-2026-2027.pdf#page=4',
  firstRound: 'July 18, 2027',
  secondRound: 'October 4, 2027',
  finalResults: 'October 23, 2027',
  nationalFilingDeadline: 'December 10, 2026',
  localFilingDeadline: 'December 30, 2026', // Removed after both consumers are updated.
  localRegistrationDeadline: 'January 30, 2027',
  localDocumentsDeadline: 'March 1, 2027',
  nationalPreliminaryListPublished: 'December 27, 2026',
  nationalDefinitiveListScheduled: 'January 18, 2027',
  localFilingNoticeUrl:
    'https://cephaiti.ht/wp-content/uploads/2026/12/NOTE-131-COLLECTIVITES-TERRITORIALES.pdf',
  nationalPreliminaryListUrl:
    'https://cephaiti.ht/publication-de-la-liste-preliminaire-des-candidats-agrees-a-la-presidence-au-senat-et-a-la-deputation/',
  amendedCalendarUrl: 'https://cephaiti.ht/wp-content/uploads/2026/12/MODIFICATIONS-CALENDRIER-ELECTORAL.pdf#page=2',
  calendarUrl: 'https://cephaiti.ht/publication-du-calendrier-electoral-actualise/',
  votingDatesUrl: 'https://cephaiti.ht/wp-content/uploads/2026/11/NOTE-83-word.pdf#page=1',
  filingNoticeUrl:
    'https://cephaiti.ht/le-cep-proroge-au-10-decembre-2026-le-delai-de-depot-des-pieces-des-candidats-a-la-presidence-et-aux-legislatives-les-candidats-aux-collectivites-territoriales-ont-jusquau-30-decembre-pour-fi/',
  updatesUrl: 'https://cephaiti.ht/notes-communiques/',
} as const

/** Format the calendar's display-only dates without a timezone conversion. */
export function localizeCepDate(date: string, lang: string): string {
  if (lang !== 'ht') return date
  const months: Record<string, string> = {
    January: 'janvye', February: 'fevriye', March: 'mas', April: 'avril',
    May: 'me', June: 'jen', July: 'jiyè', August: 'out', September: 'septanm',
    October: 'oktòb', November: 'novanm', December: 'desanm',
  }
  const match = /^(\w+) (\d{1,2}), (\d{4})$/.exec(date)
  if (match && months[match[1]]) {
    const day = match[2] === '1' ? '1ye' : match[2]
    return `${day} ${months[match[1]]} ${match[3]}`
  }
  return date
}
