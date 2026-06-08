export default function SubmitCasePage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black tracking-tight text-coal">Submit a Case for Review</h1>
      <p className="mt-3 text-slate-600">This static starter form is ready to connect to Netlify Forms, Jotform, Airtable, Supabase, or another intake system.</p>
      <form name="submit-case" method="POST" data-netlify="true" className="card mt-8 grid gap-5 p-6">
        <input type="hidden" name="form-name" value="submit-case" />
        <div>
          <label className="label">Case number</label>
          <input name="caseNumber" className="input" placeholder="Example: CR0202600000" />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div><label className="label">Court</label><input name="court" className="input" placeholder="Lucas County Common Pleas" /></div>
          <div><label className="label">Official involved</label><input name="official" className="input" placeholder="Judge or prosecutor name" /></div>
        </div>
        <div>
          <label className="label">Why should this be reviewed?</label>
          <textarea name="reason" className="input min-h-36" placeholder="Explain the public safety concern. Include source links when possible." />
        </div>
        <div>
          <label className="label">Source links</label>
          <textarea name="sources" className="input min-h-24" placeholder="Docket links, articles, filings, public records, police reports, sentencing entries" />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div><label className="label">Your name</label><input name="name" className="input" /></div>
          <div><label className="label">Your email</label><input name="email" type="email" className="input" /></div>
        </div>
        <button className="rounded-xl bg-blueDeep px-5 py-3 text-sm font-black text-white hover:bg-coal" type="submit">Submit for review</button>
      </form>
    </section>
  );
}
