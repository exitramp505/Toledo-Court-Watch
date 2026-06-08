import Link from 'next/link';
import { Official } from '@/lib/data';
import { ScoreBadge } from './ScoreBadge';

export function OfficialCard({ official }: { official: Official }) {
  const basePath = official.role === 'Judge' ? '/judges' : '/prosecutors';
  return (
    <Link href={`${basePath}/${official.id}`} className="card block p-6 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <div className="badge border-gold/40 bg-amberSoft text-slate-900">{official.role}</div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-coal">{official.name}</h2>
          <p className="mt-1 text-sm font-semibold text-slate-600">{official.office}</p>
        </div>
        <ScoreBadge score={official.score} />
      </div>
      <p className="text-sm leading-6 text-slate-700">{official.summary}</p>
      <div className="mt-6 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl bg-slate-50 p-3"><div className="font-black">{official.casesTracked}</div><div className="text-xs text-slate-500">Cases</div></div>
        <div className="rounded-xl bg-slate-50 p-3"><div className="font-black">{official.violentCases}</div><div className="text-xs text-slate-500">Violent</div></div>
        <div className="rounded-xl bg-slate-50 p-3"><div className="font-black">{official.flaggedCases}</div><div className="text-xs text-slate-500">Flags</div></div>
      </div>
    </Link>
  );
}
