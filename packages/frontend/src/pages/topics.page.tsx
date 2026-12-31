import { EvidenceChart } from '@/components/review/evidence-chart.component';
import { ReviewPage } from '@/components/review/review-page.component';
import { quarter, siteShift } from '@/queries/absence';
import { acceptance, daysToFill, quality } from '@/queries/hiring';
import { ageBand, firstYearSource } from '@/queries/leavers';
import { femaleShareGrade, gapGrade, siteShiftMix } from '@/queries/pay';

export function LeaversPage() {
  return (
    <ReviewPage topic="leavers">
      <EvidenceChart
        query={firstYearSource}
        title="First-year resignation by recruitment source"
        note="Share of hires who resigned within 365 days. Hired January 2024 to September 2025."
      />
      <EvidenceChart
        query={ageBand}
        title="Voluntary turnover by age band"
        note="Annualised, January 2024 to September 2026."
      />
    </ReviewPage>
  );
}

export function HiringPage() {
  return (
    <ReviewPage topic="hiring">
      <EvidenceChart
        wide
        query={quality}
        title="Offer acceptance against first-year resignation"
        note="The best channels sit at the bottom right: offers are accepted and people stay."
        height={340}
      />
      <EvidenceChart query={acceptance} title="Offer acceptance by external source" />
      <EvidenceChart
        query={daysToFill}
        title="Median days to fill by job family"
        note="External hires only."
      />
    </ReviewPage>
  );
}

export function AbsencePage() {
  return (
    <ReviewPage topic="absence">
      <EvidenceChart
        query={siteShift}
        title="Sickness absence by site type and shift"
        note="Share of available working days lost, January 2024 to September 2026."
      />
      <EvidenceChart
        query={quarter}
        title="Sickness absence by quarter of the year"
        note="The same quarters added together across the years in the data."
      />
    </ReviewPage>
  );
}

export function PayPage() {
  return (
    <ReviewPage topic="pay">
      <EvidenceChart
        query={gapGrade}
        title="Median gender pay gap within each grade"
        note="Above zero means men’s median pay is higher. Shown where there are at least 5 men and 5 women."
      />
      <EvidenceChart
        query={femaleShareGrade}
        title="Women as a share of each grade"
        note="G1 is the entry grade. Grades with fewer than 5 colleagues are left out."
      />
      <EvidenceChart
        wide
        query={siteShiftMix}
        title="Women as a share of each site type and shift"
        note="Colleagues employed on 30 April 2026."
      />
    </ReviewPage>
  );
}
