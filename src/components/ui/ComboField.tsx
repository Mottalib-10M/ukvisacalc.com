/**
 * Saisie libre + liste de propositions sous le champ (combobox ARIA, modèle AirportField de flightcompcalc) :
 * pour une longue liste (412 codes SOC) dont les libellés ne tiennent pas dans une liste native.
 * Le choix retenu s'affiche en entier sous le champ, sur plusieurs lignes si besoin.
 */
import { useId, useState } from 'react';
interface Option { value: string; label: string }
interface Props { id: string; label: string; query: string; onQuery: (q: string) => void; results: Option[]; value: string; chosen: string; onChange: (v: string) => void; placeholder?: string; noMatch: string; chosenPrefix: string; className?: string }
export default function ComboField({ id, label, query, onQuery, results, value, chosen, onChange, placeholder, noMatch, chosenPrefix, className = '' }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const lb = useId();
  const shown = results.slice(0, 8);
  const pick = (o: Option) => { onChange(o.value); onQuery(''); setOpen(false); };
  return (
    <div className={`relative grid grid-rows-subgrid row-span-3 content-start gap-y-0 ${className}`}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-navy-700">{label}</label>
      <input id={id} type="text" role="combobox" autoComplete="off" spellCheck={false} value={query} placeholder={placeholder}
        aria-autocomplete="list" aria-expanded={open} aria-controls={`${lb}-lb`} aria-describedby={`${id}-chosen`}
        aria-activedescendant={open && shown[active] ? `${lb}-${shown[active].value}` : undefined}
        onFocus={() => { setOpen(true); setActive(0); }}
        onChange={(e) => { onQuery(e.target.value); setOpen(true); setActive(0); }}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, shown.length - 1)); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
          else if (e.key === 'Enter' && open && shown[active]) { e.preventDefault(); pick(shown[active]); }
          else if (e.key === 'Escape') { setOpen(false); onQuery(''); }
        }}
        className="h-12 w-full rounded-lg border border-navy-300 bg-white px-3 text-navy-900 placeholder:text-navy-500 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/20" />
      <p id={`${id}-chosen`} className="mt-1 text-sm text-navy-700">{chosenPrefix} <strong className="font-semibold text-navy-900">{chosen}</strong></p>
      {open && (
        <ul id={`${lb}-lb`} role="listbox" className="absolute left-0 right-0 top-[4.5rem] z-30 max-h-80 overflow-auto rounded-lg border border-navy-200 bg-white py-1 shadow-lg">
          {shown.length === 0 && <li className="px-3 py-2 text-sm text-navy-600">{noMatch}</li>}
          {shown.map((o, i) => (
            <li key={o.value} id={`${lb}-${o.value}`} role="option" aria-selected={o.value === value}
              onMouseDown={(e) => { e.preventDefault(); pick(o); }} onMouseEnter={() => setActive(i)}
              className={`cursor-pointer px-3 py-2 text-sm ${i === active ? 'bg-accent-50 text-accent-800' : 'text-navy-800'}`}>{o.label}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
