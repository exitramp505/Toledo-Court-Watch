import { CaseTable } from '@/components/CaseTable';

export default function CasesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black tracking-tight text-coal">Case Tracker</h1>
      <p className="mt-3 max-w-3xl text-slate-600">A searchable case table will eventually connect each record to public dockets, filings, sentencing entries, public records, and archived sources.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <input className="input" placeholder="Search by case number, charge, judge, prosecutor" />
        <select className="input"><option>All courts</option><option>Lucas County Common Pleas</option><option>Toledo Municipal Court</option></select>
        <select className="input"><option>All flags</option><option>Major charge reduction</option><option>Low bond</option><option>Dismissal in gun case</option></select>
      </div>
      <div className="mt-8"><CaseTable /></div>
    </section>
  );
}
