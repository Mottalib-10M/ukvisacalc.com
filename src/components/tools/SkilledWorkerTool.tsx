/**
 * Skilled Worker eligibility: occupation code × salary × hours × situation → threshold, gap, verdict,
 * plus the application fee and surcharge for the main applicant. Engine: lib/engine/skilled.ts.
 * First render = build defaults; the URL (?soc=&sal=&h=&sit=&n=&t=&in=&pay=) is read after mounting.
 */
import { useEffect, useMemo, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import ComboField from '../ui/ComboField';
import Toggle from '../ui/Toggle';
import Shell, { Row, Verdict } from './Shell';
import { checkSkilledWorker, OCCUPATIONS, payOptions, SITUATION_LABELS, type Nation, type Situation } from '../../lib/engine/skilled';
import { FEE, ihs } from '../../lib/engine/fees';
import { readParams, num, str, updateURL } from '../../lib/url-state';
import { gbp } from './fmt';

interface Props { initialCode?: string; initialSalary?: number; initialSituation?: Situation; title?: string; costHref?: string; ratesHref?: string; id?: string }
const NATIONS: Nation[] = ['England', 'Scotland', 'Wales', 'Northern Ireland'];
const LONDON = ['England (excluding London / Fringe)', 'London Fringe', 'Outer London', 'Inner London'] as const;
// Certificates issued from 1 January 2027 follow the new Temporary Shortage List (HC 791); the default follows the build day.
const COS_DEFAULT = (typeof __BUILD_DAY__ === 'string' ? __BUILD_DAY__ : '2026-12-10') >= '2027-01-01' ? '2027' : '2026';

export default function SkilledWorkerTool({ initialCode = '2136', initialSalary = 45000, initialSituation = 'standard', title = 'Skilled Worker salary check', costHref, ratesHref, id = 'sw' }: Props) {
  const [code, setCode] = useState(initialCode);
  const [q, setQ] = useState('');
  const [salary, setSalary] = useState(initialSalary);
  const [hours, setHours] = useState(37.5);
  const [sit, setSit] = useState<Situation>(initialSituation);
  const [nation, setNation] = useState<Nation>('England');
  const [area, setArea] = useState<(typeof LONDON)[number]>(LONDON[0]);
  const [trans, setTrans] = useState('no');
  const [where, setWhere] = useState('outside');
  const [pay, setPay] = useState(0);
  const [nhs, setNhs] = useState('no');
  const [crit, setCrit] = useState('no');
  const [cos, setCos] = useState(COS_DEFAULT);

  useEffect(() => {
    const u = readParams(window.location.search);
    setCos(str(u, 'cos', COS_DEFAULT)); setCrit(str(u, 'isl', 'no')); setCode(str(u, 'soc', initialCode)); setSalary(num(u, 'sal', initialSalary)); setHours(num(u, 'h', 37.5));
    setSit((str(u, 'sit', initialSituation) as Situation)); setNation((str(u, 'n', 'England') as Nation)); setTrans(str(u, 't', 'no')); setWhere(str(u, 'in', 'outside')); setPay(num(u, 'pay', 0));
  }, [initialCode, initialSalary, initialSituation]);

  const occ = OCCUPATIONS.find((o) => o.code === code);
  const scale = occ ? payOptions(occ, nation, area, trans !== 'no') : [];
  const payRate = scale.length ? (scale[Math.min(pay, scale.length - 1)]?.rate ?? scale[0].rate) : undefined;
  const r = useMemo(() => checkSkilledWorker({ code, salary, hours, situation: sit, nation, transitional: trans === 'yes', mediumBefore2025: trans !== 'no', inside: where === 'inside', payRate, healthEmployer: nhs === 'yes', islCriteria: crit === 'yes', cosFrom2027: cos === '2027' }), [code, salary, hours, sit, nation, trans, where, payRate, nhs, crit, cos]);
  useEffect(() => { updateURL({ soc: code, sal: salary, h: hours === 37.5 ? undefined : hours, sit: sit === 'standard' ? undefined : sit, n: nation === 'England' ? undefined : nation, t: trans === 'no' ? undefined : trans, in: where === 'inside' ? 'inside' : undefined, pay: pay || undefined, isl: crit === 'yes' ? 'yes' : undefined, cos: cos === COS_DEFAULT ? undefined : cos }); }, [code, salary, hours, sit, nation, trans, where, pay, crit, cos]);

  const ql = q.trim().toLowerCase();
  const list = OCCUPATIONS.filter((o) => !ql || o.code.startsWith(ql) || o.title.toLowerCase().includes(ql) || o.examples.some((e) => e.toLowerCase().includes(ql)));
  const options = (ql ? list : [...(occ ? [occ] : []), ...list.filter((o) => o !== occ)]).slice(0, 400).map((o) => ({ value: o.code, label: `${o.code} ${o.title}${o.tier === 'ineligible' ? ' (not eligible)' : ''}` }));
  const isl = r.islApplies;
  const healthFee = occ && (occ.table === 'Table 3' || occ.table === 'Table 3a' || ['6135', '6136'].includes(occ.code));
  const fee3 = FEE.skilledWorker(where as 'outside' | 'inside', 3, isl);
  const feeHc = FEE.healthCare(where as 'outside' | 'inside', 3);
  const summary = r.eligibleCode ? (r.passes ? `Meets the threshold: ${gbp(r.required)}` : `Short by ${gbp(-r.gap)} (needs ${gbp(r.required)})`) : 'Occupation code not eligible';

  return (
    <Shell id={id} title={title} summary={summary}
      result={<>
        <p className="text-sm font-medium text-navy-700">Minimum salary for this job</p>
        <p className="tabular-nums mt-1 text-3xl font-bold text-navy-900">{!r.eligibleCode ? 'Not eligible' : r.goingRateFullTime != null ? gbp(r.required) : 'Choose the pay band'}</p>
        <div className="mt-3"><Verdict ok={r.eligibleCode && r.goingRateFullTime != null ? r.passes : r.eligibleCode ? null : false}>
          {!r.eligibleCode ? 'This occupation code cannot be sponsored for a new Skilled Worker visa.' : r.goingRateFullTime == null ? 'Choose the pay band of the job.' : r.passes ? `Your salary of ${gbp(r.countedSalary)} meets it, with ${gbp(r.gap)} to spare.` : `Your salary is ${gbp(-r.gap)} below the threshold.`}
        </Verdict></div>
        <table className="mt-3 w-full text-sm"><tbody className="divide-y divide-navy-200">
          {r.eligibleCode && <Row label={`Points option ${r.option}`} value={`${r.floor ? gbp(r.floor) + ' floor' : ''}${r.share < 1 ? ` · ${Math.round(r.share * 100)}% of the rate` : ''}`} />}
          {r.goingRateFullTime != null && <Row label="Going rate (full time)" value={gbp(r.goingRateFullTime)} />}
          {r.goingRateProRata != null && hours !== 37.5 && <Row label={`Going rate for ${hours} h a week`} value={gbp(r.goingRateProRata)} />}
          {r.goingRateHourly != null && <Row label="Going rate per hour" value={gbp(r.goingRateHourly)} />}
          <Row label="Your pay per hour" value={gbp(r.hourlyPay)} />
          <Row label={`Visa fee, up to 3 years (${where} the UK)`} value={healthFee ? `${gbp(feeHc)} on the Health and Care visa, else ${gbp(fee3)}` : gbp(fee3)} />
          <Row label="Health surcharge, 3 years" value={healthFee ? 'none if Health and Care visa' : gbp(ihs(36, where as 'outside', false))} />
        </tbody></table>
        <p className="mt-3 text-xs text-navy-700">{r.codeNote}</p>
        {r.warnings.map((w) => <p key={w} className="mt-1 text-xs text-amber-800">{w}</p>)}
        {r.alternatives.length > 1 && <details className="mt-3 text-sm"><summary className="cursor-pointer font-medium text-accent-700">Threshold in each situation</summary>
          <table className="mt-2 w-full text-xs"><tbody className="divide-y divide-navy-200">{r.alternatives.map((a) => <Row key={a.situation} label={a.label} value={gbp(a.required)} />)}</tbody></table></details>}
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">{costHref && <a className="font-medium text-accent-700 underline" href={costHref}>Full cost with family</a>}{ratesHref && <a className="font-medium text-accent-700 underline" href={ratesHref}>All going rates</a>}</p>
      </>}>
      <ComboField id={`${id}-q`} label="Occupation code (SOC 2020): find your job" query={q} onQuery={setQ} results={options} value={code} chosen={occ ? `${occ.code} ${occ.title}${occ.tier === 'ineligible' ? ' (not eligible)' : ''}` : code} chosenPrefix="Selected:" onChange={(v) => { setCode(v); setPay(0); }} placeholder="nurse, 2136, chef, engineer…" noMatch="No occupation matches: try another word or the 4-digit code." className="sm:col-span-2" />
      <NumberField id={`${id}-sal`} label="Gross salary per year" value={salary} onChange={setSalary} unit="£" max={1_000_000} />
      <NumberField id={`${id}-h`} label="Hours per week" value={hours} onChange={setHours} unit="h" max={80} decimals={1} />
      <SelectField id={`${id}-sit`} label="Your situation" value={sit} onChange={(v) => setSit(v as Situation)} options={Object.entries(SITUATION_LABELS).map(([value, label]) => ({ value, label }))} />
      <SelectField id={`${id}-n`} label="Where the job is" value={nation} onChange={(v) => setNation(v as Nation)} options={NATIONS.map((n) => ({ value: n, label: n }))} />
      {occ?.scale === 'table5' && nation === 'England' && <SelectField id={`${id}-area`} label="Pay area" value={area} onChange={(v) => setArea(v as (typeof LONDON)[number])} options={LONDON.map((a) => ({ value: a, label: a }))} />}
      {scale.length > 0 && <SelectField id={`${id}-pay`} label="Pay band or role" value={String(Math.min(pay, scale.length - 1))} onChange={(v) => setPay(Number(v))} options={scale.map((s, i) => ({ value: String(i), label: `${s.label}: ${gbp(s.rate)}` }))} />}
      {['1171', '1231', '1232', '2113', '2114', '3111', '3211', '3212', '6135', '6136'].includes(code) && <Toggle id={`${id}-nhs`} label="Employer is NHS or regulated care" value={nhs} onChange={setNhs} options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }]} />}
      {occ?.isl && !occ.isl.all && occ.isl.nations.includes(nation) && cos === '2026' && <Toggle id={`${id}-crit`} label={`Salary List only for: ${occ.isl.criteria.replace(/^only\s*/i, '')}`} value={crit} onChange={setCrit} options={[{ value: 'no', label: 'Not my job' }, { value: 'yes', label: 'My job' }]} className="sm:col-span-2" />}
      <Toggle id={`${id}-in`} label="Applying from" value={where} onChange={setWhere} options={[{ value: 'outside', label: 'Outside UK' }, { value: 'inside', label: 'Inside UK' }]} />
      <SelectField id={`${id}-trans`} label="Already a Skilled Worker?" value={trans} onChange={setTrans} options={[{ value: 'no', label: 'No, first Skilled Worker visa' }, { value: '2025', label: 'Yes, in this job since before 22 July 2025' }, { value: 'yes', label: 'Yes, continuously since before 4 April 2024' }]} />
      <SelectField id={`${id}-cos`} label="Certificate of sponsorship" value={cos} onChange={setCos} options={[{ value: '2026', label: 'Issued by 31 December 2026 (current lists)' }, { value: '2027', label: 'Issued from 1 January 2027 (new list, HC 791)' }]} className="sm:col-span-2" />
    </Shell>
  );
}
