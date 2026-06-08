import Link from 'next/link';
import { Scale } from 'lucide-react';

const nav = [
  ['Judges', '/judges'],
  ['Prosecutors', '/prosecutors'],
  ['Cases', '/cases'],
  ['Methodology', '/methodology'],
  ['Submit Case', '/submit-case']
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blueDeep text-white shadow-sm">
            <Scale size={22} />
          </div>
          <div>
            <div className="text-lg font-black tracking-tight text-coal">Toledo Court Watch</div>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Public Safety Accountability</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-xl px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100 hover:text-coal">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
