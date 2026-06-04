'use client';

import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { EDUCATION, SKILLS } from '../data/constants';
import Reveal from './Reveal';

function SkillRow({ skill, index }: { skill: string; index: number }) {
  return (
    <li className="group border-t border-stone-250/80 first:border-t-0">
      <div className="flex items-start gap-4 py-5 md:py-6 transition-colors duration-300 hover:bg-accent-muted/50 -mx-4 px-4 md:-mx-6 md:px-6">
        <span
          className="font-display text-sm font-bold text-ink/20 tabular-nums pt-0.5 w-6 shrink-0"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="font-medium text-[0.9375rem] md:text-base text-ink/80 leading-snug flex-1">
          {skill}
        </span>
        <ArrowUpRight
          size={16}
          strokeWidth={2.25}
          className="shrink-0 mt-0.5 text-accent opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
          aria-hidden="true"
        />
      </div>
    </li>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-20 md:py-28 bg-cream border-t border-stone-250/70"
    >
      <div className="pointer-events-none absolute inset-0 ambient-skills" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 md:px-10 lg:px-14">
        <Reveal>
          <header className="mb-14 md:mb-16 max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink/45 mb-4">
              Năng lực & đào tạo
            </p>
            <h2
              id="skills-heading"
              className="font-display font-black text-[clamp(2rem,5vw,3rem)] tracking-tight text-ink leading-[0.95]"
            >
              Kỹ năng & học vấn
            </h2>
            <div className="w-10 h-px bg-accent mt-6" aria-hidden="true" />
          </header>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <div className="lg:col-span-5">
            <Reveal delay={80}>
              <h3 className="font-display text-xl font-bold tracking-tight text-ink mb-6">
                Kỹ năng
              </h3>
              <ul role="list" className="border-b border-stone-250/80">
                {SKILLS.map((skill, index) => (
                  <SkillRow key={skill} skill={skill} index={index} />
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-6 xl:pl-12">
            <Reveal delay={140}>
              <h3 className="font-display text-xl font-bold tracking-tight text-ink mb-6">
                Học vấn
              </h3>
              <article className="p-8 md:p-10 bg-stone-150/50 border border-stone-250/80 shadow-education transition-transform duration-300 hover:-translate-y-0.5">
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-11 h-11 border border-stone-250/80 bg-cream shrink-0">
                    <GraduationCap
                      size={22}
                      strokeWidth={2.25}
                      className="text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink/45 mb-2">
                      Đại học
                    </p>
                    <p className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink leading-snug">
                      {EDUCATION.school}
                    </p>
                    <p className="mt-3 text-[0.9375rem] md:text-base text-ink/65 font-medium">
                      Chuyên ngành:{' '}
                      <span className="text-ink font-semibold">{EDUCATION.major}</span>
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
