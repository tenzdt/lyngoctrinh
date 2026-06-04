'use client';

import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES, type ExperienceItem } from '../data/constants';
import Reveal from './Reveal';

function ExperienceEntry({
  job,
  index,
}: {
  job: ExperienceItem;
  index: number;
}) {
  const isAccent = index % 2 === 1;
  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <article
      className={`group relative transition-transform duration-300 ease-out hover:-translate-y-0.5 ${
        isAccent ? 'lg:ml-auto lg:max-w-[94%] lg:-mt-14' : 'lg:max-w-[94%]'
      }`}
    >
      <div
        className={`relative p-8 md:p-10 border ${
          isAccent
            ? 'bg-brand-deep text-cream border-brand-deep shadow-card-dark'
            : 'bg-cream text-ink border-stone-250/80 shadow-card-light'
        }`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8 pb-6 border-b border-current/10">
          <div>
            <p
              className={`font-display text-4xl md:text-5xl font-black tracking-tighter leading-none mb-3 ${
                isAccent ? 'text-cream/25' : 'text-ink/15'
              }`}
              aria-hidden="true"
            >
              {indexLabel}
            </p>
            <p
              className={`text-xs font-medium uppercase tracking-[0.2em] mb-2 ${
                isAccent ? 'text-cream/50' : 'text-ink/45'
              }`}
            >
              {job.role}
            </p>
            <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight leading-tight">
              {job.title}
            </h3>
          </div>
          <p
            className={`font-medium text-base md:text-lg max-w-[16rem] md:text-right ${
              isAccent ? 'text-cream/80' : 'text-ink/70'
            }`}
          >
            {job.company}
          </p>
        </div>

        <ul className="space-y-4" role="list">
          {job.tasks.map((task) => (
            <li key={task} className="flex gap-3 md:gap-4">
              <ArrowUpRight
                size={18}
                strokeWidth={2.25}
                className={`shrink-0 mt-1 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                  isAccent ? 'text-accent' : 'text-accent'
                }`}
                aria-hidden="true"
              />
              <span
                className={`text-[0.9375rem] md:text-base leading-relaxed ${
                  isAccent ? 'text-cream/75' : 'text-ink/65'
                }`}
              >
                {task}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-20 md:py-28 bg-stone-150/40 border-t border-stone-250/70"
    >
      <div className="pointer-events-none absolute inset-0 ambient-experience" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 md:px-10 lg:px-14">
        <Reveal>
          <header className="mb-14 md:mb-20 max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink/45 mb-4">
              Hành trình nghề nghiệp
            </p>
            <h2
              id="experience-heading"
              className="font-display font-black text-[clamp(2rem,5vw,3rem)] tracking-tight text-ink leading-[0.95]"
            >
              Kinh nghiệm làm việc
            </h2>
            <div className="w-10 h-px bg-accent mt-6" aria-hidden="true" />
            <p className="mt-6 text-[0.9375rem] md:text-base text-ink/60 leading-relaxed max-w-[52ch] font-medium">
              Hai kỳ thực tập tập trung vào content, social và vận hành kênh số cho thương hiệu.
            </p>
          </header>
        </Reveal>

        <div className="relative space-y-10 lg:space-y-6">
          <div
            className="hidden lg:block absolute left-0 top-8 bottom-8 w-px bg-stone-250/80"
            aria-hidden="true"
          />

          {EXPERIENCES.map((job, index) => (
            <Reveal key={job.company} delay={index * 140}>
              <ExperienceEntry job={job} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
