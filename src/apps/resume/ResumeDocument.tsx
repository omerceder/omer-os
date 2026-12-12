import type { ReactElement, ReactNode } from 'react';
import { profile, resume } from '@/content/content';

function Section({ title, children }: { title: string; children: ReactNode }): ReactElement {
  return (
    <section className="flex flex-col gap-6">
      <h3 className="m-0 text-11 tracking-[1px] text-navy">{title}</h3>
      {children}
    </section>
  );
}

function Period({ children }: { children: ReactNode }): ReactElement {
  return <span className="float-right text-muted">{children}</span>;
}

/** The white page of the CV, all from content.ts. */
export function ResumeDocument(): ReactElement {
  return (
    <article className="mx-auto flex max-w-500 flex-col gap-14 bg-white px-34 pt-36 pb-40 font-page text-11 leading-[1.5] text-document-ink shadow-page">
      <div>
        <h2 className="m-0 font-document text-28 leading-[1.1]">{profile.name}</h2>
        <p className="mx-0 mt-2 mb-0 text-12 font-bold text-navy">{resume.headline}</p>
        <p className="mx-0 mt-6 mb-0 text-muted">{resume.contact}</p>
      </div>
      <span aria-hidden="true" className="border-0 border-t-2 border-solid border-navy" />
      <Section title="EXPERIENCE">
        {resume.experience.map((job) => (
          <p key={`${job.role}-${job.period}`} className="m-0">
            <b>{job.role}</b> · {job.company} <Period>{job.period}</Period>
            <br />
            {job.impact}
          </p>
        ))}
      </Section>
      <Section title="PROJECTS">
        {resume.projects.map((project) => (
          <p key={project.name} className="m-0">
            <b>{project.name}</b>: {project.summary}
          </p>
        ))}
      </Section>
      <Section title="SKILLS">
        <p className="m-0">{resume.skills}</p>
      </Section>
      <Section title="EDUCATION">
        {resume.education.map((entry) => (
          <p key={entry.degree} className="m-0">
            <b>{entry.degree}</b> · {entry.institution} <Period>{entry.year}</Period>
          </p>
        ))}
      </Section>
    </article>
  );
}
