import type { Headlines } from '@/queries/summary';

import { days, pct, points, pounds, signed, signedPoints } from './format';

/**
 * All narrative for the review. Numbers always come from the live summary query.
 * `holds` checks that the data still supports the claim. When it does not, the
 * page shows `neutral`, so a refresh can never leave a false statement on screen.
 */
export interface Finding {
  holds: (h: Headlines) => boolean;
  claim: (h: Headlines) => string;
  neutral: (h: Headlines) => string;
}

export interface Figure {
  label: string;
  value: string;
  note?: string;
}

export interface TopicContent extends Finding {
  nav: string;
  question: string;
  figures: (h: Headlines) => Figure[];
  limits: string[];
  method: string[];
}

export type TopicId = 'reset' | 'leavers' | 'hiring' | 'absence' | 'pay';

export const statement = (finding: Finding, h: Headlines) =>
  finding.holds(h) ? finding.claim(h) : finding.neutral(h);

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const absenceGroup = (h: Headlines) =>
  h.TopAbsenceSite === 'Distribution Centre'
    ? `Distribution centre ${lower(h.TopAbsenceShift)}s`
    : h.TopAbsenceSite;

export const topics: Record<TopicId, TopicContent> = {
  reset: {
    nav: 'Reset',
    question: 'Did the Store Rota and Pay Reset work?',
    holds: (h) => h.StoreChange < 0 && h.ResetEffect < 0,
    claim: (h) =>
      `Store turnover fell ${points(h.StoreChange)} after the reset. At sites without it, turnover ${h.ComparisonChange < 0 ? 'fell' : 'rose'} ${points(h.ComparisonChange)}.`,
    neutral: (h) =>
      `Store turnover went from ${pct(h.StorePre)} to ${pct(h.StorePost)} after the reset, which does not show a clear gain over other sites.`,
    figures: (h) => [
      { label: 'Store turnover before', value: pct(h.StorePre), note: 'Jan 2024 to Mar 2025' },
      { label: 'Store turnover after', value: pct(h.StorePost), note: 'Jul 2025 to Sep 2026' },
      { label: 'Change beyond comparison sites', value: signedPoints(h.ResetEffect), note: 'percentage points' },
      { label: 'Stores where turnover rose', value: `${h.StoresWorse} of ${h.StoresTotal}` },
      { label: 'Store eNPS', value: `${signed(h.StoreEnpsFirst)} to ${signed(h.StoreEnpsLast)}`, note: 'first to latest survey' },
    ],
    limits: [
      'This is a before-and-after comparison, not a controlled trial. Other things that affected only stores could explain part of the change.',
      'The comparison sites are two distribution centres and one contact centre. Their jobs and labour markets differ from stores.',
      'A single store has few leavers, so its change can swing by chance. Use the store chart to decide where to ask questions, not to rank managers.',
    ],
    method: [
      'Annualised voluntary turnover is voluntary leavers divided by month-end headcount added up across the months, times 12. A colleague is counted as a leaver in the month of their termination date.',
      'Before is January 2024 to March 2025. After is July 2025 to September 2026. The rollout quarter, April to June 2025, is left out.',
      'The change beyond comparison sites is the store change minus the combined distribution and contact centre change. Head office is not included.',
      'eNPS is the share scoring 9 or 10 minus the share scoring 0 to 6, shown only for groups with at least 10 responses.',
      'The latest survey, June 2026, has only three months of leavers after it, so it is left out of the six-month comparison.',
    ],
  },
  leavers: {
    nav: 'Leavers',
    question: 'Where are we losing people?',
    holds: (h) => h.FirstYearShare >= 0.4,
    claim: (h) =>
      `${pct(h.FirstYearShare, 0)} of people who resign do so within their first year.`,
    neutral: (h) =>
      `${pct(h.FirstYearShare, 0)} of people who resign do so within their first year, so losses are spread across length of service.`,
    figures: (h) => [
      { label: 'Resignations in the first year', value: pct(h.FirstYearShare), note: 'of all voluntary leavers' },
      { label: 'New hires who resign in year one', value: pct(h.FirstYearRate) },
      { label: `Highest source: ${h.WorstSource}`, value: pct(h.WorstSourceRate), note: 'resigned in year one' },
      { label: `Lowest source: ${h.BestSource}`, value: pct(h.BestSourceRate), note: 'resigned in year one' },
      { label: `Turnover at age ${h.TopAge}`, value: pct(h.TopAgeRate), note: `${pct(h.CompanyTurnover)} company-wide` },
    ],
    limits: [
      'Sources feed different jobs and sites, so part of the gap between them may come from the roles they fill.',
      'Younger colleagues are more often new and in entry-level store jobs. Age alone may not be the reason they leave.',
      'Leaving reasons are what people reported at exit, and each person gives only one.',
    ],
    method: [
      'First-year means fewer than 365 days between hire and termination.',
      'Resignation by source uses people hired from January 2024 to September 2025, so everyone had a full year in which to leave.',
      'Turnover by age uses the age band in each month, not the age at hire, across January 2024 to September 2026.',
    ],
  },
  hiring: {
    nav: 'Hiring',
    question: 'Which recruitment channels deserve investment?',
    holds: (h) => h.BestSource === h.BestAcceptSource,
    claim: (h) =>
      `${h.BestSource} is the strongest channel: ${pct(h.BestAcceptRate, 0)} of offers accepted and the fewest early resignations.`,
    neutral: (h) =>
      `No channel leads on everything: ${h.BestAcceptSource} has the highest offer acceptance and ${h.BestSource} the fewest early resignations.`,
    figures: (h) => [
      { label: `Offers accepted: ${h.BestAcceptSource}`, value: pct(h.BestAcceptRate) },
      { label: 'Offers accepted: all external', value: pct(h.AcceptanceExternal) },
      { label: `Slowest to fill: ${h.SlowFamily}`, value: days(h.SlowDays), note: 'median' },
      { label: `Fastest to fill: ${h.FastFamily}`, value: days(h.FastDays), note: 'median' },
    ],
    limits: [
      'The data has no cost per hire, so it shows which channels bring people who stay, not which give the best return.',
      'Referred candidates may differ in ways the data does not record. Results could weaken as the channel grows.',
    ],
    method: [
      'Days to fill is the median for filled posts and accepted offers, from opening to accepted offer. Internal moves are left out.',
      'Offer acceptance is offers accepted divided by offers made, external sources only.',
      'First-year resignation uses people hired from January 2024 to September 2025.',
    ],
  },
  absence: {
    nav: 'Absence',
    question: 'Where is sickness absence highest?',
    holds: (h) => h.TopAbsenceRate >= 1.5 * h.AbsenceRate,
    claim: (h) =>
      `${absenceGroup(h)} lose ${pct(h.TopAbsenceRate)} of working days to sickness, against ${pct(h.AbsenceRate)} company-wide.`,
    neutral: (h) =>
      `Sickness absence is ${pct(h.AbsenceRate)} company-wide, and no group stands far above it.`,
    figures: (h) => [
      { label: absenceGroup(h), value: pct(h.TopAbsenceRate) },
      { label: 'Company rate', value: pct(h.AbsenceRate) },
      { label: `Highest quarter: Q${h.TopQuarter}`, value: pct(h.TopQuarterRate) },
    ],
    limits: [
      'Only the distribution centres have a night shift, so night work cannot be separated from distribution centre work across the company.',
      'The figures show where absence is high, not why. They say nothing about any individual.',
      'Quarter 4 covers two years and the other quarters cover three.',
    ],
    method: [
      'The absence rate is working days lost divided by contracted working days available, both adjusted for part-time hours.',
      'Days lost and days available are matched on the same shift.',
      'An absence counts in the quarter it started, even if it runs into the next.',
    ],
  },
  pay: {
    nav: 'Pay',
    question: 'Is the gender pay gap about fairness or structure?',
    holds: (h) =>
      h.PayGap > 0 &&
      h.EntryGradeGap < 0.01 &&
      h.FemaleShareG1 > h.FemaleShareSenior,
    claim: (h) =>
      `The ${pct(h.PayGap)} pay gap is mainly about who works in which grade, not unequal pay within a grade.`,
    neutral: (h) =>
      `The median gender pay gap is ${pct(h.PayGap)}. The current data does not point clearly to grade structure as the cause.`,
    figures: (h) => [
      { label: 'Median gender pay gap', value: pct(h.PayGap), note: `${pounds(h.MedianMale)} men, ${pounds(h.MedianFemale)} women` },
      { label: 'Largest gap in G1 to G3', value: pct(h.EntryGradeGap), note: 'in either direction' },
      { label: `Widest grade gap: ${h.TopGapGrade}`, value: pct(h.TopGradeGap), note: 'needs a closer look' },
      { label: 'Women in G1', value: pct(h.FemaleShareG1, 0) },
      { label: 'Women in G5 to G8', value: pct(h.FemaleShareSenior, 0) },
    ],
    limits: [
      'This is not the statutory gender pay gap. It uses base pay only, without shift premiums or bonus.',
      'A small gap within a grade does not prove pay is fair. The widest grade gap needs a role-by-role review.',
      'Being mainly structural does not make the gap acceptable. It means equal pay within grades will not close it.',
    ],
    method: [
      'Median base hourly pay for colleagues employed on 30 April 2026. The gap is the difference as a share of men’s pay.',
      'Gaps appear only where a group has at least 5 men and 5 women. Median pay needs at least 5 colleagues.',
      'Grade charts leave out grades with fewer than 5 colleagues.',
    ],
  },
};

export const topicOrder: TopicId[] = ['reset', 'leavers', 'hiring', 'absence', 'pay'];

export const recommendation: Finding = {
  holds: topics.reset.holds,
  claim: () =>
    'Keep the Store Rota and Pay Reset, test it at sites that did not get it, and make the first year the focus of the 2027 plan.',
  neutral: () =>
    'Review the reset before extending it, and make the first year the focus of the 2027 plan.',
};

export interface Priority extends Finding {
  title: string;
  topic: TopicId;
  action: string;
  caution: string;
  measure: string;
}

export const priorities: Priority[] = [
  {
    title: 'Keep the reset, and pilot it elsewhere',
    topic: 'reset',
    ...topics.reset,
    action:
      'Keep all three parts for stores. Pilot rota notice and guaranteed hours at one distribution centre or the contact centre before any wider rollout. Visit the stores where turnover rose.',
    caution:
      'Rotas, hours and pay changed together, so the data cannot show which part made the difference.',
    measure: 'Voluntary turnover at the pilot site against the others',
  },
  {
    title: 'Fix the first year',
    topic: 'leavers',
    ...topics.leavers,
    action:
      'Set up a first-year programme for store and entry-level hires, with check-ins at 30, 90 and 180 days, starting with 18 to 24 year olds.',
    caution: 'The data shows when people leave, not what would have kept them.',
    measure: 'Share of new hires who resign in year one',
  },
  {
    title: 'Give store colleagues a next step',
    topic: 'reset',
    holds: (h) => h.TopReasonPost === 'Career Progression',
    claim: (h) =>
      `Career progression is now the top reason store colleagues give for leaving, at ${pct(h.TopReasonPostShare, 0)} of leavers since the reset.`,
    neutral: (h) =>
      `${h.TopReasonPost} is now the top reason store colleagues give for leaving, at ${pct(h.TopReasonPostShare, 0)} of leavers since the reset.`,
    action:
      'Publish clear routes from entry grades to supervisor roles, and show internal vacancies to every store.',
    caution:
      'Its share grew mostly because fewer people now leave over pay and hours. Compare rates as well as shares.',
    measure: 'Store turnover for career reasons, and internal fill rate',
  },
  {
    title: 'Shift hiring towards channels that keep people',
    topic: 'hiring',
    ...topics.hiring,
    action:
      'Expand the referral scheme, and record cost per hire so channels can be compared on value. Start technology hiring earlier.',
    caution: 'Grow referrals in steps and watch who is being reached, so the workforce does not narrow.',
    measure: 'First-year resignation and cost per hire, by channel',
  },
  {
    title: 'Tackle absence on distribution centre nights',
    topic: 'absence',
    ...topics.absence,
    action:
      'Review night shift patterns, workload and occupational health support. Plan extra cover for the first quarter.',
    caution: 'Find the cause before changing attendance rules, which could penalise people who are ill.',
    measure: 'Night shift absence rate, by quarter',
  },
  {
    title: 'Close the pay gap through progression',
    topic: 'pay',
    ...topics.pay,
    action:
      'Set goals for women’s promotion into G5 and above, and for recruitment to distribution centre roles. Review the grade with the widest gap role by role.',
    caution: 'Changing who works in each grade takes years, so expect slow movement.',
    measure: 'Women’s share of G5 and above, and the gap within each grade',
  },
];

export const footerText = 'Synthetic data, DataDNA December 2026 challenge.';
