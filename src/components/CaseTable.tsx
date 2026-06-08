import { cases } from '@/lib/data';

export function CaseTable() {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-100 text-xs uppercase tracking-[0.14em] text-slate-600">
            <tr>
              <th className="px-5 py-4">Case</th>
              <th className="px-5 py-4">Court</th>
              <th className="px-5 py-4">Judge</th>
              <th className="px-5 py-4">Prosecutor</th>
              <th className="px-5 py-4">Original charge</th>
              <th className="px-5 py-4">Outcome</th>
              <th className="px-5 py-4">Flags</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {cases.map((item) => (
              <tr key={item.id} className="align-top">
                <td className="px-5 py-4 font-black text-coal">{item.caseNumber}<div className="mt-1 text-xs font-semibold text-slate-500">{item.sourceStatus}</div></td>
                <td className="px-5 py-4 text-slate-700">{item.court}</td>
                <td className="px-5 py-4 text-slate-700">{item.judge}</td>
                <td className="px-5 py-4 text-slate-700">{item.prosecutor}</td>
                <td className="px-5 py-4 text-slate-700">{item.originalCharge}</td>
                <td className="px-5 py-4 text-slate-700">{item.finalOutcome}</td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    {item.flags.map((flag) => <span key={flag} className="badge border-red-200 bg-red-50 text-red-800">{flag}</span>)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
