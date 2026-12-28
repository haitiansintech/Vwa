import assert from 'node:assert/strict'
import test from 'node:test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import './test-env'
import { cepCalendar, localizeCepDate } from '@/lib/election-calendar'
import TimelinePage from '@/app/[lang]/(marketing)/timeline/page'
import ExplainerPage from '@/app/[lang]/(marketing)/why-this-election-matters/page'

test('the December 27 CEP notice separates registration and supporting documents', () => {
  assert.equal(cepCalendar.localRegistrationDeadline, 'January 30, 2027')
  assert.equal(cepCalendar.localDocumentsDeadline, 'March 1, 2027')
  assert.equal(cepCalendar.voterRegistrationDeadline, 'May 20, 2027')
  assert.equal(localizeCepDate(cepCalendar.localRegistrationDeadline, 'ht'), '30 janvye 2027')
  assert.equal(localizeCepDate(cepCalendar.localDocumentsDeadline, 'ht'), '1ye mas 2027')
})

for (const lang of ['en', 'ht'] as const) {
  for (const [name, Page] of [['timeline', TimelinePage], ['explainer', ExplainerPage]] as const) {
    test(`${name} renders current candidate dates and official sources in ${lang}`, () => {
      const html = renderToStaticMarkup(<Page params={{ lang }} />)
      for (const date of [cepCalendar.localRegistrationDeadline, cepCalendar.localDocumentsDeadline, cepCalendar.voterRegistrationDeadline, cepCalendar.nationalPreliminaryListPublished]) {
        assert.ok(html.includes(localizeCepDate(date, lang)), `missing ${date}`)
      }
      assert.ok(html.includes(cepCalendar.localFilingNoticeUrl))
      assert.ok(html.includes(cepCalendar.nationalPreliminaryListUrl))
      assert.ok(html.includes(lang === 'ht' ? 'dat limit pou enskripsyon elektè yo' : 'not a voter registration deadline') || html.includes(lang === 'en' ? 'not voter registration deadlines' : 'dat limit pou enskripsyon elektè yo'))
      assert.ok(html.includes(lang === 'ht' ? 'Nòt 131 ranplase dat pou kandida lokal yo' : 'Note 131 supersedes its local dates'))
      assert.ok(!html.includes('December 30, 2026'))
      assert.ok(!html.includes('30 desanm 2026'))
      assert.ok(html.includes(lang === 'ht' ? 'lis preliminè' : 'preliminary lists') || html.includes(lang === 'ht' ? 'Lis preliminè' : 'Preliminary Candidate Lists'))
      assert.ok(html.includes(`href="/${lang}/eligibility"`), 'eligibility navigation must preserve language')
      const nextPage = name === 'timeline' ? 'resources' : 'timeline'
      assert.ok(html.includes(`href="/${lang}/${nextPage}"`), 'related navigation must preserve language')
    })
  }
}
