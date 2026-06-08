import Link from 'next/link';
import { AlertTriangle, Database, FileSearch, ShieldCheck } from 'lucide-react';
import { dashboardStats, officials } from '@/lib/data';
import { OfficialCard } from '@/components/OfficialCard';
import { CaseTable } from '@/components/CaseTable';

const principles = [
  { icon: Database, title: 'Public records first', text: 'Every claim should connect to a docket, filing, public record, public meeting, official report, or archived source.' },
  { icon: FileSearch, title: 'Case-level detail', text: 'The unit of evidence is the case record: charge, bond, plea, sentence, official involved, and source.' },
  { icon: ShieldCheck, title: 'Public safety focus', text: 'Violent, gun, domestic violence, repeat offender, and victim-impact cases receive the highest review priority.' },
  { icon: AlertTriangle, title: 'Transparent flags', text: 'Flags identify patterns needing review. They are not accusations by themselves.' }
];

export default function Home() {
  return (
    <div>
      <section className="bg-coal text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="badge border-gold/40 bg-gold/10 text-gold">Toledo and Lucas County criminal justice accountability</div>
            <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-6xl">Track judges, prosecutors, and the real outcomes of criminal cases.</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">A public dashboard for evaluating whether local criminal justice officials are protecting public safety, enforcing the law, and using discretion responsibly.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/cases" className="rounded-xl bg-gold px-5 py-3 text-sm font-black text-coal hover:bg-yellow-400">View case tracker</Link>
              <Link href="/methodology" className="rounded-xl border border-white/20 px-5 py-3 text-sm font-black text-white hover:bg-white/10">Read methodology</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-8 grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        {dashboardStats.map((stat) => (
          <div key={stat.label} className="card p-5">
            <div className="text-3xl font-black text-coal">{stat.value}</div>
            <div className="mt-1 font-bold text-slate-800">{stat.label}</div>
            <div className="mt-2 text-xs leading-5 text-slate-500">{stat.helper}</div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-coal">Featured officials</h2>
            <p className="mt-2 max-w-2xl text-slate-600">Sample profiles show how judges and prosecutors will appear once verified data is entered.</p>
          </div>
          <Link href="/judges" className="hidden rounded-xl bg-blueDeep px-4 py-3 text-sm font-black text-white md:inline-flex">Browse officials</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {officials.slice(0, 4).map((official) => <OfficialCard key={official.id} official={official} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-black tracking-tight text-coal">Recent tracked cases</h2>
          <p className="mt-2 max-w-2xl text-slate-600">Use this layout to track original charges, outcomes, officials, and public safety flags.</p>
        </div>
        <CaseTable />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-4">
          {principles.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-6">
              <Icon className="text-blueDeep" />
              <h3 className="mt-4 text-lg font-black text-coal">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
