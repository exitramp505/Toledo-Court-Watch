export function ScoreBadge({ score }: { score: number }) {
  const label = score >= 85 ? 'Strong' : score >= 70 ? 'Generally firm' : score >= 55 ? 'Mixed' : score >= 40 ? 'Lenient' : 'Very lenient';
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blueDeep text-lg font-black text-white">{score}</div>
      <div>
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Accountability score</div>
        <div className="font-black text-coal">{label}</div>
      </div>
    </div>
  );
}
