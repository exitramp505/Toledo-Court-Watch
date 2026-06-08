import { OfficialCard } from '@/components/OfficialCard';
import { officials } from '@/lib/data';

export default function ProsecutorsPage() {
  const prosecutors = officials.filter((official) => official.role === 'Prosecutor');
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black tracking-tight text-coal">Prosecutors</h1>
      <p className="mt-3 max-w-3xl text-slate-600">Track charge reductions, dismissals, firearm specifications, sentencing recommendations, diversion decisions, and repeat offender handling.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {prosecutors.map((official) => <OfficialCard key={official.id} official={official} />)}
      </div>
    </section>
  );
}
