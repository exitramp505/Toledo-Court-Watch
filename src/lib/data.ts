export type Official = {
  id: string;
  name: string;
  role: 'Judge' | 'Prosecutor';
  office: string;
  score: number;
  casesTracked: number;
  violentCases: number;
  flaggedCases: number;
  summary: string;
};

export type CaseRecord = {
  id: string;
  caseNumber: string;
  defendant: string;
  court: string;
  judge: string;
  prosecutor: string;
  originalCharge: string;
  finalOutcome: string;
  status: string;
  flags: string[];
  sourceStatus: 'Sample' | 'Verified';
};

export const officials: Official[] = [
  {
    id: 'judge-sample-one',
    name: 'Sample Judge One',
    role: 'Judge',
    office: 'Lucas County Common Pleas Court',
    score: 72,
    casesTracked: 18,
    violentCases: 9,
    flaggedCases: 4,
    summary: 'Generally firm record in the sample dataset, with several release and sentencing decisions requiring review.'
  },
  {
    id: 'judge-sample-two',
    name: 'Sample Judge Two',
    role: 'Judge',
    office: 'Toledo Municipal Court',
    score: 58,
    casesTracked: 21,
    violentCases: 6,
    flaggedCases: 8,
    summary: 'Mixed record in the sample dataset, with repeated flags on bond and probation enforcement decisions.'
  },
  {
    id: 'prosecutor-sample-one',
    name: 'Sample Prosecutor One',
    role: 'Prosecutor',
    office: 'Lucas County Prosecutor Office',
    score: 67,
    casesTracked: 16,
    violentCases: 11,
    flaggedCases: 5,
    summary: 'Sample profile showing charge reductions, firearm specification handling, and sentencing recommendations.'
  },
  {
    id: 'prosecutor-sample-two',
    name: 'Sample Prosecutor Two',
    role: 'Prosecutor',
    office: 'City of Toledo Prosecutor',
    score: 81,
    casesTracked: 24,
    violentCases: 7,
    flaggedCases: 3,
    summary: 'Stronger sample record with fewer flagged reductions and consistent follow-through on repeat offender cases.'
  }
];

export const cases: CaseRecord[] = [
  {
    id: 'case-001',
    caseNumber: 'SAMPLE-2026-CR-001',
    defendant: 'Sample Defendant A',
    court: 'Lucas County Common Pleas',
    judge: 'Sample Judge One',
    prosecutor: 'Sample Prosecutor One',
    originalCharge: 'Felonious Assault, F2',
    finalOutcome: 'Plea to Aggravated Assault, F4. Community control.',
    status: 'Closed',
    flags: ['Major charge reduction', 'Community control in violent case'],
    sourceStatus: 'Sample'
  },
  {
    id: 'case-002',
    caseNumber: 'SAMPLE-2026-CR-002',
    defendant: 'Sample Defendant B',
    court: 'Toledo Municipal Court',
    judge: 'Sample Judge Two',
    prosecutor: 'Sample Prosecutor Two',
    originalCharge: 'Domestic Violence, M1',
    finalOutcome: 'Plea accepted. Jail suspended. Protective order issued.',
    status: 'Closed',
    flags: ['Suspended jail', 'Victim safety review'],
    sourceStatus: 'Sample'
  },
  {
    id: 'case-003',
    caseNumber: 'SAMPLE-2026-CR-003',
    defendant: 'Sample Defendant C',
    court: 'Lucas County Common Pleas',
    judge: 'Sample Judge One',
    prosecutor: 'Sample Prosecutor One',
    originalCharge: 'Aggravated Robbery with Firearm Spec, F1',
    finalOutcome: 'Pending. Bond set. Firearm specification active.',
    status: 'Pending',
    flags: ['Violent offense', 'Firearm specification'],
    sourceStatus: 'Sample'
  },
  {
    id: 'case-004',
    caseNumber: 'SAMPLE-2025-CR-101',
    defendant: 'Sample Defendant D',
    court: 'Lucas County Common Pleas',
    judge: 'Sample Judge Two',
    prosecutor: 'Sample Prosecutor One',
    originalCharge: 'Weapons Under Disability, F3',
    finalOutcome: 'Dismissed without prejudice.',
    status: 'Closed',
    flags: ['Dismissal in gun case', 'Needs source review'],
    sourceStatus: 'Sample'
  }
];

export const dashboardStats = [
  { label: 'Cases tracked', value: '79', helper: 'Replace sample records with verified public data' },
  { label: 'Officials tracked', value: '24', helper: 'Judges, prosecutors, and offices' },
  { label: 'Public safety flags', value: '31', helper: 'Bond, plea, sentence, and dismissal flags' },
  { label: 'Verified records', value: '0%', helper: 'Seed data is placeholder only' }
];

export const scoringBands = [
  { range: '85–100', label: 'Strong public-safety record' },
  { range: '70–84', label: 'Generally firm' },
  { range: '55–69', label: 'Mixed record' },
  { range: '40–54', label: 'Lenient pattern' },
  { range: '0–39', label: 'Very lenient pattern' }
];
