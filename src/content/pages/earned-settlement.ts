import { definePage } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const S = K.P.settlement;
/**
 * Figures CONFIRMED in "A Fairer Pathway to Settlement: government response to the consultation"
 * (CP 1707, added to GOV.UK on 2 November 2026, accessible version 12 November 2026, read 22 November 2026), Table 1
 * and chapters 1 to 8. First rules: Statement of Changes HC 791, laid 10 December 2026 (APP SW10 to SW13, read in the
 * PDF on 2026-12-10), Skilled Worker route only, in force 27 January 2027 (params-2026.json > settlement.earned2027).
 * The November 2025 consultation (CP 1448) opened 20 November 2025 and closed 13 February 2026.
 */
const CP = {
  read: '2026-11-22', published: '2026-11-02', opened: '2025-11-20', closed: '2026-02-13', responses: 204667,
  baselineYears: 10, floor: 12571, household: 25142, higherRate: 50271, additionalRate: 125141,
  breachYears: 20, careWorkerDate: '2027-02-01',
};
// Someone who started a Skilled Worker visa on 2 September 2024, no long trips.
const now = K.settlementDate('skilled-worker', '2024-09-02', [{ out: '2025-07-19', back: '2025-08-10' }]);
const baseline = K.addYears(now.start, CP.baselineYears);
const E = S.earned2027;

export default definePage({
  id: 'earned-settlement',
  group: 'settlement',
  order: 70,
  nav: 'Earned settlement (from 27 January 2027)',
  card: 'CP 1707 and the first rules (HC 791): Skilled Workers on a 10-year path from 27 January 2027, 5 years at £50,271 or in public service.',
  title: 'Earned Settlement UK: the Confirmed 10-Year Path to ILR',
  description: `Earned settlement UK: from 27 January 2027 Skilled Workers need ${E.years} years for ILR, or 5 at ${K.gbp(E.fiveYearSalary)} (HC 791); the wider ${CP.baselineYears}-year model of CP 1707 comes later.`,
  h1: 'Earned settlement in the UK: what the government confirmed, and what still applies',
  intro: `The first earned settlement rules are laid: from ${K.date(E.from)}, a Skilled Worker needs ${E.years} years for ILR unless they earn ${K.gbp(E.fiveYearSalary)}, work in a listed public service job or are protected. Other routes keep ${S.skilledWorkerYears} years for now.`,
  resume: `Earned settlement is the reform that makes indefinite leave to remain depend on character, contribution, integration and residence rather than on time alone. The Home Office consulted on it from ${K.date(CP.opened)} to ${K.date(CP.closed)} (CP 1448) and published its response, "A Fairer Pathway to Settlement" (CP 1707), on ${K.date(CP.published)}, after ${K.int(CP.responses)} responses. The response confirms a starting point of ${CP.baselineYears} years for most people, a 5-year pathway for those earning at least ${K.gbp(CP.higherRate)} in three of the last five years, eligible health and education workers and British connections, a 3-year pathway at ${K.gbp(CP.additionalRate)}, and ${CP.breachYears} years after immigration breaches or recent use of public funds. Everyone must have B2 English, the Life in the UK test, no government debt and no criminal record. The first rules followed on 10 December 2026: the Statement of Changes HC 791 puts the Skilled Worker route on a ${E.years}-year path for applications made from ${K.date(E.from)}, with 5 years kept for a salary of ${K.gbp(E.fiveYearSalary)}, Table 3 public service jobs and protected care, health and education workers. The rest is phased in from 2027 by later changes. The calculator below applies the rules in force and warns when your date falls after ${K.date(E.from)}.`,
  tool: { kind: 'ilr', props: { initialRoute: 'skilled-worker', title: 'Your ILR date under the rules in force today' } },
  body: (h) => `
<h2>Earned settlement in the UK: the first rules, from 27 January 2027</h2>
<p>On 10 December 2026 the Home Office laid the Statement of Changes ${h.src('hc_791', 'HC 791')}, which "begins the implementation of Earned Settlement". It changes the Skilled Worker route only, for applications for settlement made on or after ${K.date(E.from)}; an application made before that date is decided under the rules of 26 January 2027, with ${S.skilledWorkerYears} years.</p>
${h.table(['Case (HC 791, SW 21 and SW 23A.3)', 'Qualifying period', 'Salary from the sponsor'], [
    ['Most Skilled Workers', `${E.years} years`, 'the usual settlement threshold'],
    ['Salary of at least ' + K.gbp(E.fiveYearSalary), '5 years, one-off application', `${K.gbp(E.fiveYearSalary)} and the going rate`],
    ['Public service job at RQF 6 or above in Table 3 of Appendix Skilled Occupations (health and education)', '5 years', `${K.gbp(E.transitionalSalary)} and the pay-scale rate`],
    ['Care workers (6135, 6136) and health or education workers below RQF 6 whose time includes a permission applied for before 12 May 2025', '5 years, one-off application', `${K.gbp(E.transitionalSalary)}, and for care workers ${K.gbp(E.transitionalSalary)} actually earned in the last 12 months`],
  ], 'Statement of Changes HC 791 (10 December 2026), APP SW10 to SW13, in force 27 January 2027.', ['l', 'l', 'l'])}
<p>The 5-year route at ${K.gbp(E.fiveYearSalary)} and the transitional route are a one-off chance. The application must be made within ${E.applyWithinDays} days of completing the 5 years; someone whose permission held on ${K.date(E.from)} runs beyond the 5 years can apply at any time before it expires, and someone who had already completed 5 years by that date can apply before the permission held then expires. A refusal on an application made from ${K.date(E.from)} cannot be followed by a second 5-year application: protected care and health workers would need another 5 years, other Skilled Workers would wait for the wider model. The Table 3 public service route is not one-off. HC 791 also lets workers first sponsored before 4 April 2024 keep their lower salary terms for extensions until 4 April 2035 instead of 2030. Spouse, Global Talent, UK Ancestry and long residence periods are not changed by HC 791.</p>
<h2>The wider model announced in November 2026</h2>
<p>The government response (${h.src('earned_settlement_response', 'CP 1707')}) sets out the "final approach" to settlement for every route. HC 791 applies only its first part: the explanatory memorandum says the framework "will be phased in from 2027 through subsequent changes to the Immigration Rules", without dating the next steps. The response says the qualifying immigration breaches "will be set out in the Immigration Rules". The other dated measure is for care workers: from ${K.date(CP.careWorkerDate)}, a care worker whose sponsor loses its licence will have up to 120 days to secure a job offer and a further 60 days to resolve their status.</p>
<h2>The confirmed pathways</h2>
${h.table(['Pathway', 'Who it is for', 'What you need'], [
    ['3 years', 'Exceptional economic contribution', `Earnings of ${K.gbp(CP.additionalRate)} in 3 of the 4 years before applying, or qualifying through the Highest Talent Group`],
    ['5 years', 'Higher earners, public service, British connection', `Earnings of ${K.gbp(CP.higherRate)} in 3 of the last 5 years; or 5 years in an eligible health or education occupation; or partner, parent or child of a British citizen, or UK Ancestry`],
    [`${CP.baselineYears} years`, 'The default for anyone following the rules', `Earnings of ${K.gbp(CP.floor)} in 5 of the previous 7 years`],
    [`${CP.breachYears} years`, 'Immigration breaches or public funds', `For anyone who committed a qualifying breach as an adult, or used specified public funds in the 5 years before applying`],
  ], 'Table 1 of "A Fairer Pathway to Settlement: government response" (CP 1707, November 2026). The mandatory requirements apply on every pathway.', ['l', 'l', 'l'])}
<p>The earnings thresholds follow the income tax bands: ${K.gbp(CP.floor)} for the minimum contribution, ${K.gbp(CP.higherRate)} for the higher rate and ${K.gbp(CP.additionalRate)} for the additional rate. Couples can combine their earnings to reach a household threshold of ${K.gbp(CP.household)}, twice the individual one. Children, people aged 65 and over and those who cannot meet the requirement because of a physical or mental condition are exempt from the minimum income requirement. The eligible public service jobs are health and education roles on national pay scales, such as doctors, nurses and teachers, listed in Annex C of the response.</p>
<h2>Requirements nobody can offset</h2>
<p>Higher earnings or public service cannot make up for the minimum standards. Every applicant must show good character and suitability, have no outstanding government debt (NHS charges, unpaid tax or National Insurance, Home Office litigation costs), have English at B2, have passed the Life in the UK test and show sustained contribution. The criminality rule is much stricter than today: "any adult applicant with a criminal record in the UK will be refused settlement", including cautions, discharges and fines. Overseas convictions also count where the conduct would be an offence in the UK.</p>
<h2>What changed from the consultation</h2>
<ul>
<li><strong>No reduction for C1 English</strong>: B2 is the standard, and C1 gives no shorter path.</li>
<li><strong>No reduction for volunteering</strong>: the government "will not use volunteering to reduce settlement periods".</li>
<li><strong>Breaches</strong>: the consultation offered 5 to 20 extra years; the response fixes a ${CP.breachYears}-year pathway for specified breaches committed as an adult, such as overstaying, breaching a visa condition or using deception. Illegal entry will ordinarily add 10 years, except where Article 31 of the Refugee Convention protects the person.</li>
<li><strong>Public funds</strong>: instead of 5 or 10 extra years, an applicant who used specified public funds in the 5 years before applying must either spend 5 continuous years on a qualifying route without them or complete ${CP.breachYears} years.</li>
<li><strong>Workers below RQF 6</strong>: the proposed 15-year path is dropped; they default to ${CP.baselineYears} years.</li>
<li><strong>Long residence closes</strong>: the ${h.a('long-residence-ilr', 'long residence route')} goes, and time on Visit, Student, Graduate, Temporary Worker, Youth Mobility and other temporary routes will no longer count towards settlement.</li>
<li><strong>Families</strong>: a partner who arrives with the main applicant settles at the same time; one who joins later completes the same period. Children under 18 settle with their parents, and 18 to 24-year-olds who keep child-dependant status settle with the family without an earnings test. From 25, a person must qualify in their own right.</li>
</ul>
<h2>People already in the UK</h2>
<p>The response is explicit that there is no general protection for people already here: applications are "ordinarily considered under the Immigration Rules in force at the date of settlement decision", and the transitional arrangements "do not create a wider exemption for everyone already living in the UK". The cohorts that are protected, all with the cut-off of the May 2025 Immigration White Paper, are:</p>
<ul>
<li>care workers who entered or switched into the route before May 2025: they keep 5 years if they meet the £25,000 salary, sponsorship and employment requirements, and those who do not can apply for a further 5-year Health and Care visa;</li>
<li>health and education workers below RQF 6 on a national pay scale who came before May 2025: they keep a 5-year route;</li>
<li>the pre-April 2024 Skilled Worker cohort: they can extend on their current salary terms until 2035 instead of 2030.</li>
</ul>
<p>BN(O) holders keep settlement after 5 years, the Afghan schemes immediate settlement and the Armed Forces 4 years, but these groups must also meet the new criminality rule and the B2 English standard unless an exemption applies.</p>
<h2>What applies today</h2>
<p>Until ${K.date(E.from)} the Immigration Rules set the periods shown on the ${h.a('indefinite-leave-to-remain', 'ILR page')}: ${S.skilledWorkerYears} years for Skilled Worker, family and UK Ancestry, ${S.longResidenceYears} for long residence. From that date only the Skilled Worker period changes, as set out above. One other change from the same white paper is already law: HC 1691 raises the English level for settlement to B2 for applications from ${K.date(S.englishB2SettlementFrom)}.</p>
<p>The difference is large for someone starting out. A Skilled Worker who arrived on ${K.date(now.start)} completes 5 years in ${K.monthYear(K.addYears(now.start, 5))}, after ${K.date(E.from)}: on a salary of at least ${K.gbp(E.fiveYearSalary)} they can apply from ${K.date(now.earliestApply)}, within ${E.applyWithinDays} days of the 5 years unless their permission held on ${K.date(E.from)} runs longer; below it and outside a Table 3 job, they reach ${E.years} years on ${K.date(baseline)}. Keep payslips, P60s and tax records for every year.</p>
<p>Sources: the ${h.src('earned_settlement_response', 'government response (CP 1707)')}, read on ${K.date(CP.read)}, and the ${h.src('earned_settlement', 'consultation page')}.</p>`,
  faqs: [
    { q: 'Has the 10-year settlement rule come into force?', a: `For Skilled Workers it starts on ${K.date(E.from)}: the Statement of Changes HC 791, laid on 10 December 2026, sets ${E.years} years for applications made from that date, or 5 with a salary of ${K.gbp(E.fiveYearSalary)}, a Table 3 public service job or the transitional protection. Family, UK Ancestry and Global Talent keep their periods until later rules are laid.` },
    { q: 'Will earned settlement apply to people already on a visa?', a: `For most, yes once it starts: the response says applications are ordinarily decided under the rules in force on the date of decision and gives no general exemption. Only defined cohorts who arrived before the May 2025 White Paper keep 5 years, mainly care workers and health or education staff below RQF 6 on national pay scales.` },
    { q: 'How can a high earner settle sooner under earned settlement?', a: `By earning at least ${K.gbp(CP.higherRate)} in three of the five years before applying, which gives the 5-year pathway, or ${K.gbp(CP.additionalRate)} in three of the four years before applying, which gives 3 years. The mandatory requirements still apply: B2 English, Life in the UK test, no government debt and no criminal record.` },
    { q: 'Will long residence disappear under earned settlement?', a: `Yes, the response says the Long Residence route will close and time on temporary routes such as Student or Graduate will no longer count. Until the new rules start, it remains in force with its ${S.longResidenceYears}-year qualifying period and the ${S.maxAbsenceDays}-day rolling absence rule, so someone close to ten years can still apply under the current appendix.` },
    { q: 'Can I still settle after 5 years as a Skilled Worker from 27 January 2027?', a: `Yes in three cases set by HC 791: your sponsor pays you at least ${K.gbp(E.fiveYearSalary)} and the going rate; your job is a public service job at degree level in Table 3 of Appendix Skilled Occupations; or you are a care, health or education worker whose time includes a permission applied for before 12 May 2025, on a salary of ${K.gbp(E.transitionalSalary)}. Otherwise the period is ${E.years} years.` },
    { q: 'What is the 28-day window for 5-year Skilled Worker settlement?', a: `Under HC 791 the ${K.gbp(E.fiveYearSalary)} route and the transitional route are one-off: you must apply within ${E.applyWithinDays} days after completing 5 years, or, if the permission you hold on ${K.date(E.from)} runs past that point, before it expires. A refusal on an application made from ${K.date(E.from)} rules out a second 5-year attempt.` },
  ],
  related: ['indefinite-leave-to-remain', 'long-residence-ilr', 'ilr-requirements', 'uk-visa-changes-2027', 'british-citizenship-application', 'skilled-worker-visa'],
  sources: ['hc_791', 'earned_settlement_response', 'earned_settlement', 'hc_1691', 'hc_584', 'ilr'],
});
