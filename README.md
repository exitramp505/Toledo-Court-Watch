# Toledo Court Watch

A Next.js + Tailwind starter for tracking Toledo and Lucas County judges, prosecutors, criminal cases, public safety flags, and accountability metrics.

## Important

This project ships with **sample placeholder data only**. Do not publish the sample names or sample case claims as real information. Replace the data in `src/lib/data.ts` with verified public records before launch.

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Netlify setup

1. Create a GitHub repository.
2. Upload/push this project.
3. Connect the repo to Netlify.
4. Build command: `npm run build`.
5. Publish directory: `.next`.
6. Node version: `20`.

The included `netlify.toml` already sets the build command and Node version.

## Where to edit data

Edit:

```text
src/lib/data.ts
```

## Recommended next steps

- Replace sample data with verified Lucas County and Toledo Municipal Court records.
- Add Supabase for persistent data storage.
- Add admin login for reviewed case entry.
- Add source archive fields for dockets, filings, sentencing entries, and public records.
- Add correction request workflow.
