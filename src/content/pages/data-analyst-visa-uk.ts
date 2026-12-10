import { definePage } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const S = K.P.skilledWorker;
const da = K.occ('3544');
const std = K.checkSkilledWorker({ code: '3544', salary: 0, hours: 37.5, situation: 'standard', nation: 'England' });
const ne = K.checkSkilledWorker({ code: '3544', salary: 0, hours: 37.5, situation: 'new-entrant', nation: 'England' });
// Temporary Shortage List of HC 791 (laid 10 December 2026), certificates issued from 1 January 2027 to 31 July 2028.
const N = K.P.tsl2027;
const in27 = (c: string) => N.codes.includes(c);
const DATA = ['3544', '3133', '2133', '2433', '2134', '4152'].map((c) => K.occ(c));

export default definePage({
  id: 'data-analyst-visa-uk',
  group: 'work',
  order: 260,
  nav: 'Data analyst visa',
  card: 'Code 3544 stays on the Temporary Shortage List until 31 July 2028 under HC 791: threshold, deadline and the data codes nearby.',
  title: 'Data Analyst Visa 2026: SOC 3544, Shortage List and Salary',
  description: `Data analyst visa: SOC 3544 is open to new applicants only through the Temporary Shortage List, at ${K.gbp(std.required)}, until July 2028 (HC 791). Data codes compared.`,
  h1: 'Data analyst visa: a shortage list job with a deadline',
  intro: `Data analysts (code 3544) can still be sponsored from abroad, at ${K.gbp(std.required)}, but only on a certificate of sponsorship issued on or before ${K.date(N.until)}, under the list renewed by HC 791, and new applicants cannot bring dependants.`,
  resume: `Data analysts are coded 3544 in the Standard Occupational Classification, and since 22 July 2025 that code sits in Table 1a of Appendix Skilled Occupations, the "medium skilled" list. A medium skilled job is open to new Skilled Worker applicants only while it is on a shortage list, and 3544 is on the Temporary Shortage List of Appendix Skilled Worker, for certificates of sponsorship issued before ${K.SOC.tslUntil}, and it stays on the new list laid in the Statement of Changes HC 791 for certificates issued from ${K.date(N.from)} to ${K.date(N.until)}. The salary test is the usual one: the higher of ${K.gbp(S.general)} and the going rate of ${K.gbp(da.goingRate!)}, so ${K.gbp(std.required)} for a full-time post, or ${K.gbp(ne.required)} for a new entrant such as a recent graduate. Two limits come with the list: new applicants in a medium skilled job cannot bring a partner or children, and after ${K.date(N.until)} the code closes to newcomers unless a later Statement of Changes extends the list. Many roles called "data" sit in other codes, some of them higher skilled and permanently open, which is why the code chosen by the employer decides the case.`,
  tool: { kind: 'sw', props: { initialCode: '3544', initialSalary: 42000, title: 'Data analyst salary check' } },
  body: (h) => `
<h2>Data roles, code by code</h2>
${h.table(['Code', 'Table', 'New applicants', 'Going rate'], DATA.map((o) => [`${o.code} ${o.title}`, o.table, o.table === 'Table 1' ? 'open' : o.tsl || in27(o.code) ? `${o.tsl ? `until ${K.SOC.tslUntil}` : 'no'}; ${in27(o.code) ? `until ${K.date(N.until)}` : 'closed'} from ${K.date(N.from)}` : 'not eligible', o.goingRate ? K.gbp(o.goingRate) : '–']), 'Appendix Skilled Occupations, the Temporary Shortage List (SW 6.1A) and, from 1 January 2027, the list of HC 791.', ['l', 'l', 'l', 'r'])}
<p>The examples printed under each code show where the line falls. Data architects and data engineers are listed under 2133, IT business analysts, architects and systems designers; "statistical data scientists" under 2433 with actuaries and economists. Both are degree-level codes in Table 1, open without a deadline but with going rates of ${K.gbp(K.occ('2133').goingRate!)} and ${K.gbp(K.occ('2433').goingRate!)}. Data entry clerks (4152) are in Table 6 and cannot be sponsored at all. An employer may not pick 3544 to avoid a higher rate if the job is really a data engineer's: SW 6.2 lets the caseworker refuse a less appropriate code.</p>
<h2>What the Temporary Shortage List changes, and what it does not</h2>
<p>The list makes the code eligible; it does not lower the salary. A data analyst therefore needs the general threshold of ${K.gbp(S.general)}, which here is above the going rate, unless one of the usual discounts applies. A graduate switching from a Student or Graduate visa, or anyone under 26, can be paid the new entrant rate of ${K.gbp(ne.required)} for up to ${S.newEntrant.maxStayYears} years in total. The PhD discounts do not apply: 3544 is not eligible for PhD points.</p>
<p>The deadline concerns the certificate, not the visa. A certificate assigned on or before ${K.SOC.tslUntil} can still be used for an application within its three months of validity, and a worker granted a visa keeps it for its whole length. The Statement of Changes ${h.src('hc_791', 'HC 791')}, laid on 10 December 2026, keeps 3544 on the new Temporary Shortage List for certificates issued from ${K.date(N.from)} to ${K.date(N.until)}, so an extension on a new certificate stays possible in that window. A medium skilled worker already in the job before 22 July 2025 keeps access to it under the transitional rules; someone recruited through the list after that date has no such protection if the code later leaves the list, which HC 791 says plainly for every code removed from it.</p>
<h2>The family question</h2>
<p>GOV.UK states that a partner or child outside the UK can join a worker in a medium skilled job only if the worker has been in such a job on a Skilled Worker visa since before 22 July 2025, or if the child was born in the UK. For a data analyst recruited from abroad now, that rules out bringing a family on the same route. A partner with their own visa (a Skilled Worker job of their own, or Global Talent) is a different matter; the ${h.a('skilled-worker-dependants', 'dependants page')} sets out the rules and the ${h.a('temporary-shortage-list', 'Temporary Shortage List page')} lists every code on it.</p>`,
  faqs: [
    { q: 'Is data analyst on the shortage occupation list?', a: `It is on the Temporary Shortage List, not the Immigration Salary List. That keeps code 3544 open to new Skilled Worker applicants for certificates issued before ${K.SOC.tslUntil}, at the normal threshold of ${K.gbp(std.required)}, without the lower floor or reduced fee that the Immigration Salary List would bring.` },
    { q: 'Can a data scientist be sponsored under 3544?', a: `Only if the job really is a data analyst’s. Statistical data scientists are an example title of code 2433, a higher skilled code open without a deadline and with a going rate of ${K.gbp(K.occ('2433').goingRate!)}. The employer must choose the code that best fits the duties, and a caseworker can refuse a weaker fit chosen to lower the rate.` },
    { q: 'What happens to data analyst visas after December 2026?', a: `Code 3544 stays open. The Statement of Changes HC 791 keeps it on the new Temporary Shortage List for certificates issued from ${K.date(N.from)} to ${K.date(N.until)}, at the same threshold and still without new dependants. After ${K.date(N.until)} it closes to newcomers unless a later Statement extends the list.` },
  ],
  related: ['temporary-shortage-list', 'software-developer-visa-uk', 'soc-code-checker', 'new-entrant-salary', 'skilled-worker-dependants'],
  sources: ['hc_791', 'appendix_sw', 'appendix_aso', 'sw_visa', 'sw_paid_less'],
});
