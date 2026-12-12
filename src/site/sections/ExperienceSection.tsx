import { Fragment, type ReactElement } from 'react';
import { homepage } from '@/content/content';
import type { ChangeKind } from '@/content/types';
import { cn } from '@/lib/cn';
import { sectionAnchor, sectionHeading } from '../anchors';
import { SiteSection } from '../components/SiteSection';

const CHANGE_CLASS: Readonly<Record<ChangeKind, string>> = {
  Added: 'text-site-green',
  Improved: 'text-navy',
  Fixed: 'text-site-maroon',
};

const HEADERS = [
  { label: 'Version', width: 'w-[14%]' },
  { label: 'Role @ Company', width: 'w-[28%]' },
  { label: 'When', width: 'w-[18%]' },
  { label: 'Highlights', width: 'w-[40%]' },
] as const;

/** Jobs as a release-notes table, newest first: the current one is marked NOW. */
export function ExperienceSection(): ReactElement {
  const { experience, education } = homepage;
  return (
    <SiteSection id={sectionAnchor('experience')} heading={sectionHeading('experience')}>
      {/* On phones the table scrolls sideways; the region is focusable so keys can scroll it. */}
      <div
        role="region"
        aria-label="Work history"
        // A scrollable region must be focusable (axe: scrollable-region-focusable).
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="overflow-x-auto focus-dotted"
      >
        <table className="w-full min-w-540 border-separate border-spacing-0 overflow-clip border-2 border-solid border-navy bg-white text-13 leading-[1.5]">
          <thead>
            <tr>
              {HEADERS.map((header) => (
                <th
                  key={header.label}
                  scope="col"
                  className={cn(header.width, 'bg-navy px-10 py-6 text-left text-white')}
                >
                  {header.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {experience.map((entry, index) => {
              const cell = cn(
                'px-10 py-8 align-top',
                index < experience.length - 1 &&
                  'border-0 border-b border-solid border-site-card-edge',
              );
              return (
                <tr key={entry.version}>
                  <th
                    scope="row"
                    className={cn(cell, 'text-left font-terminal text-20 font-normal text-navy')}
                  >
                    {entry.version}
                    {entry.isCurrent && (
                      <>
                        {' '}
                        <span className="bg-site-lime px-4 text-15 text-black">NOW</span>
                      </>
                    )}
                  </th>
                  <td className={cell}>
                    <b>{entry.role}</b> @ {entry.company}
                  </td>
                  <td className={cn(cell, 'whitespace-nowrap')}>{entry.period}</td>
                  <td className={cell}>
                    {entry.changes.map((change, changeIndex) => (
                      <Fragment key={change.text}>
                        {changeIndex > 0 && <br />}
                        <b className={CHANGE_CLASS[change.kind]}>{change.kind}:</b> {change.text}
                      </Fragment>
                    ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-10 mb-0 text-13">
        Education:{' '}
        {education.map((entry, index) => (
          <Fragment key={entry.degree}>
            {index > 0 && ' · '}
            <b>{entry.degree}</b>, {entry.institution}, {entry.year}
          </Fragment>
        ))}
      </p>
    </SiteSection>
  );
}
