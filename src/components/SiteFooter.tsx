export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 text-sm text-slate-600 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="mb-2 font-black text-coal">Toledo Court Watch</div>
          <p>Built to track public criminal justice outcomes using docket entries, public records, and documented case data.</p>
        </div>
        <div>
          <div className="mb-2 font-black text-coal">Data warning</div>
          <p>Sample data is included for layout only. Replace all seeded records with verified public sources before publishing claims.</p>
        </div>
        <div>
          <div className="mb-2 font-black text-coal">Fairness standard</div>
          <p>Every official profile should distinguish accused, charged, convicted, dismissed, pleaded, sentenced, and appealed outcomes.</p>
        </div>
      </div>
    </footer>
  );
}
