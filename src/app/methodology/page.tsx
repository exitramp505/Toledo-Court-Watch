import { scoringBands } from '@/lib/data';

const judgeWeights = [
  ['Violent offender release decisions', '25%'],
  ['Sentencing severity compared to similar cases', '25%'],
  ['Repeat offender handling', '20%'],
  ['Probation and community-control enforcement', '15%'],
  ['Case timeliness and courtroom management', '10%'],
  ['Appeal and reversal issues', '5%']
];

const prosecutorWeights = [
  ['Charge reductions and dismissals', '25%'],
  ['Violent, gun, and repeat offender prosecution', '25%'],
  ['Sentencing recommendations', '20%'],
  ['Plea deal strength', '15%'],
  ['Victim and public safety transparency', '10%'],
  ['Case timeliness', '5%']
];

export default function MethodologyPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black tracking-tight text-coal">Methodology</h1>
      <p className="mt-3 max-w-3xl text-slate-600">The tracker should score public safety patterns using comparable cases, documented records, and transparent rules. The goal is accountability, not rumor.</p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-2xl font-black text-coal">Judge score weights</h2>
          <div className="mt-5 divide-y divide-slate-200">
            {judgeWeights.map(([label, weight]) => (
              <div key={label} className="flex justify-between gap-6 py-3 text-sm"><span className="font-semibold text-slate-700">{label}</span><span className="font-black text-blueDeep">{weight}</span></div>
            ))}
          </div>
        </div>
        <div className="card p-6">
          <h2 className="text-2xl font-black text-coal">Prosecutor score weights</h2>
          <div className="mt-5 divide-y divide-slate-200">
            {prosecutorWeights.map(([label, weight]) => (
              <div key={label} className="flex justify-between gap-6 py-3 text-sm"><span className="font-semibold text-slate-700">{label}</span><span className="font-black text-blueDeep">{weight}</span></div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 card p-6">
        <h2 className="text-2xl font-black text-coal">Scoring bands</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-5">
          {scoringBands.map((band) => (
            <div key={band.range} className="rounded-2xl bg-slate-50 p-4">
              <div className="text-xl font-black text-blueDeep">{band.range}</div>
              <div className="mt-2 text-sm font-bold text-slate-700">{band.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 card p-6">
        <h2 className="text-2xl font-black text-coal">Publication rules</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
          <li>Do not publish a claim without a source link or archived public record.</li>
          <li>Separate accused, charged, convicted, pleaded, dismissed, and sentenced statuses.</li>
          <li>Compare similar cases to similar cases by offense type, severity, weapon, prior record, and case posture.</li>
          <li>Use flags as review indicators, not as standalone accusations.</li>
          <li>Provide a correction request process for officials, attorneys, defendants, victims, and the public.</li>
        </ul>
      </div>
    </section>
  );
}
