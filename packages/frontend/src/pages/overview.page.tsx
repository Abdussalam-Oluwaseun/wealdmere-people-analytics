import { ArrowRight } from 'lucide-react';

import { useHeadlines } from '@/components/review/headlines.context';
import { Answer } from '@/components/review/review-page.component';
import {
  priorities,
  recommendation,
  statement,
  topicOrder,
  topics,
} from '@/content/review';

export function SummaryPage() {
  const h = useHeadlines();
  return (
    <article className="flex flex-col gap-section">
      <Answer question="What should the 2027 people plan do?">
        {statement(recommendation, h)}
      </Answer>
      <ul className="border-t border-foreground">
        {topicOrder.map((id) => {
          const figure = topics[id].figures(h)[id === 'reset' ? 2 : 0];
          return (
            <li key={id} className="border-b border-border">
              <a
                href={`#${id}`}
                className="group grid items-baseline gap-x-600 gap-y-100 py-500 hover:bg-hover focus-visible:outline-2 focus-visible:outline-ring md:grid-cols-12"
              >
                <span className="md:col-span-3">
                  <span className="block text-hero-800 leading-hero-800 font-semibold tabular-nums">
                    {figure.value}
                  </span>
                  <span className="block text-200 leading-200 text-muted-foreground">
                    {figure.label}
                  </span>
                </span>
                <span className="font-heading text-500 leading-500 md:col-span-7">
                  {statement(topics[id], h)}
                </span>
                <span className="flex items-center gap-100 text-300 font-semibold text-primary md:col-span-2 md:justify-self-end">
                  {topics[id].nav}
                  <ArrowRight aria-hidden className="icon-size-200" />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export function PlanPage() {
  const h = useHeadlines();
  return (
    <article className="flex flex-col gap-section">
      <Answer question="What should the 2027 people plan prioritise?">
        Six priorities, in the order we would act on them.
      </Answer>
      <ol className="flex flex-col">
        {priorities.map((priority, index) => (
          <li
            key={priority.title}
            className="grid gap-x-800 gap-y-400 border-t border-foreground py-600 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <h2 className="font-heading text-600 leading-600 font-semibold text-balance">
                {index + 1}. {priority.title}
              </h2>
              <p className="mt-300 text-400 leading-500">{statement(priority, h)}</p>
              <a
                href={`#${priority.topic}`}
                className="mt-200 inline-block text-300 font-semibold text-primary underline underline-offset-4"
              >
                See the evidence
              </a>
            </div>
            <dl className="grid gap-400 text-300 leading-400 lg:col-span-7">
              {priority.holds(h) ? null : (
                <div role="note" className="rounded-lg bg-muted p-400">
                  <dt className="font-semibold">Check before acting</dt>
                  <dd>The current data no longer clearly supports this priority.</dd>
                </div>
              )}
              <div>
                <dt className="font-semibold">Do</dt>
                <dd>{priority.action}</dd>
              </div>
              <div>
                <dt className="font-semibold">Be careful</dt>
                <dd>{priority.caution}</dd>
              </div>
              <div>
                <dt className="font-semibold">Track</dt>
                <dd>{priority.measure}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </article>
  );
}

export function MethodPage() {
  return (
    <article className="flex flex-col gap-section">
      <Answer question="How were these numbers produced?">
        Every figure is read live from one Power BI model, using the definitions
        below.
      </Answer>
      <div className="grid gap-x-800 gap-y-section lg:grid-cols-2">
        {topicOrder.map((id) => (
          <section key={id} className="border-t border-foreground pt-300">
            <h2 className="font-heading text-500 leading-500 font-semibold">
              {topics[id].nav}
            </h2>
            <ul className="mt-300 flex max-w-prose list-disc flex-col gap-200 pl-500 text-300 leading-400">
              {topics[id].method.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <section className="border-t border-foreground pt-300">
          <h2 className="font-heading text-500 leading-500 font-semibold">
            Data and access
          </h2>
          <ul className="mt-300 flex max-w-prose list-disc flex-col gap-200 pl-500 text-300 leading-400">
            <li>
              The data covers January 2024 to September 2026. It is synthetic:
              Wealdmere Group is fictional and no real employer is described.
            </li>
            <li>
              Written findings are checked against the data each time the page
              loads. If a finding no longer holds, neutral wording replaces it.
            </li>
            <li>
              The model is meant for the People leadership team. Queries run as
              the person signed in, so the model’s own access rules apply.
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
