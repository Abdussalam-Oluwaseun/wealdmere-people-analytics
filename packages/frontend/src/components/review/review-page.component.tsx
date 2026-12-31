import type { ReactNode } from 'react';

import {
  statement,
  topics,
  type Figure,
  type TopicId,
} from '@/content/review';

import { useHeadlines } from './headlines.context';

export function Answer({ question, children }: { question: string; children: ReactNode }) {
  return (
    <header className="max-w-4xl">
      <p className="text-400 leading-400 text-muted-foreground">{question}</p>
      <h1 className="answer mt-300 font-heading text-balance">{children}</h1>
    </header>
  );
}

export function Figures({ items }: { items: Figure[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-600 gap-y-500 md:grid-cols-3 lg:grid-cols-5">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col">
          <dt className="text-300 leading-300 text-muted-foreground">
            {item.label}
          </dt>
          <dd className="mt-auto pt-100 text-hero-700 leading-hero-700 font-semibold tabular-nums">
            {item.value}
          </dd>
          <dd className="min-h-400 text-200 leading-200 text-muted-foreground">
            {item.note}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Notes({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="font-heading text-500 leading-500 font-semibold">{title}</h2>
      <ul className="mt-300 flex max-w-prose list-disc flex-col gap-200 pl-500 text-300 leading-400">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function ReviewPage({ topic, children }: { topic: TopicId; children: ReactNode }) {
  const headlines = useHeadlines();
  const content = topics[topic];
  return (
    <article className="flex flex-col gap-section">
      <Answer question={content.question}>{statement(content, headlines)}</Answer>
      <Figures items={content.figures(headlines)} />
      <div className="grid gap-x-800 gap-y-section lg:grid-cols-2">{children}</div>
      <div className="grid gap-x-800 gap-y-600 rounded-xl bg-secondary p-600 lg:grid-cols-2">
        <Notes title="What this can’t tell us" items={content.limits} />
        <Notes title="How we measured this" items={content.method} />
      </div>
    </article>
  );
}
