import { notFound } from 'next/navigation';
import { cases, officials } from '@/lib/data';
import { ScoreBadge } from '@/components/ScoreBadge';

export default function ProsecutorProfile({ params }: { params: { id: string } }) {
  const official = officials.find((item) => item.id === params.id && item.role === 'Prosecutor');
  if (!official) notFound();
  const relatedCases = cases.filter((item) => item.prosecutor === official.name);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="card p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div>
            <div className="badge border-gold/40 bg-amberSoft text-slate-900">Prosecutor</div>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-coal">{official.name}</h1>
            <p className="mt-2 font-semibold text-slate-600">{official.office}</p>
            <p className="mt-5 max-w-3xl leading-7 text-slate-700">{official.summary}</p>
          </div>
          <ScoreBadge score={official.score} />
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <div className="card p-6"><div className="text-3xl font-black">{official.casesTracked}</div><div className="text-sm text-slate-500">Cases tracked</div></div>
        <div className="card p-6"><div className="text-3xl font-black">{official.violentCases}</div><div className="text-sm text-slate-500">Violent cases</div></div>
        <div className="card p-6"><div className="text-3xl font-black">{official.flaggedCases}</div><div className="text-sm text-slate-500">Flagged cases</div></div>
      </div>

      <h2 className="mt-12 text-2xl font-black text-coal">Related sample cases</h2>
      <div className="mt-4 grid gap-4">
        {relatedCases.map((item) => (
          <div key={item.id} className="card p-5">
            <div className="font-black text-coal">{item.caseNumber}</div>
            <p className="mt-2 text-sm text-slate-700">{item.originalCharge} → {item.finalOutcome}</p>
            <div className="mt-3 flex flex-wrap gap-2">{item.flags.map((flag) => <span key={flag} className="badge border-red-200 bg-red-50 text-red-800">{flag}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
