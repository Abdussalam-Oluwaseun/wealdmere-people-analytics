import type { Headlines } from '@/queries/summary';

/** Shaped like the verified live result of queries/summary/headlines.dax. */
export const headlines: Headlines = {
  StorePre: 0.41807, StorePost: 0.24427, StoreChange: -17.3799,
  ComparisonChange: -1.4546, ResetEffect: -15.9253, StoresTotal: 60,
  StoresImproved: 50, StoresWorse: 10, PayHoursPre: 0.2224, PayHoursPost: 0.06606,
  TopReasonPost: 'Career Progression', TopReasonPostShare: 0.30309,
  StoreEnpsFirst: -11.2563, StoreEnpsLast: 7.9019, CompanyTurnover: 0.2913,
  FirstYearShare: 0.52383, FirstYearRate: 0.43698, BestSource: 'Employee Referral',
  BestSourceRate: 0.20664, WorstSource: 'Job Board', WorstSourceRate: 0.53659,
  TopAge: '18-24', TopAgeRate: 0.54411, AcceptanceExternal: 0.81157,
  BestAcceptSource: 'Employee Referral', BestAcceptRate: 0.91943,
  SlowFamily: 'Technology', SlowDays: 86, FastFamily: 'Store Operations', FastDays: 19,
  AbsenceRate: 0.02713, TopAbsenceSite: 'Distribution Centre', TopAbsenceShift: 'Night',
  TopAbsenceRate: 0.05803, TopQuarter: 1, TopQuarterRate: 0.03332, PayGap: 0.06272,
  MedianMale: 14.19, MedianFemale: 13.3, TopGapGrade: 'G4', TopGradeGap: 0.03832,
  EntryGradeGap: 0.00198, FemaleShareAll: 0.5324, FemaleShareG1: 0.64625,
  FemaleShareSenior: 0.39205,
};

export const headlineTable = (values: Partial<Headlines>) => ({
  columns: Object.keys(values).map((name) => ({ name: `[${name}]` })),
  rows: [Object.values(values)],
});
