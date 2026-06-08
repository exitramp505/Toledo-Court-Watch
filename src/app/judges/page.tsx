import { OfficialCard } from '@/components/OfficialCard';
import { officials } from '@/lib/data';

export default function JudgesPage() {
  const judges = officials.filter((official) => official.role === 'Judge');
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black tracking-tight text-coal">Judges</h1>
      <p className="mt-3 max-w-3xl text-slate-600">Track bond decisions, sentencing patterns, probation enforcement, violent offender handling, and case timeliness.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {judges.map((official) => <OfficialCard key={official.id} official={official} />)}
      </div>
    </section>
  );
}
