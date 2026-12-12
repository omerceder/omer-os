import type { ReactElement } from 'react';
import { homepage } from '@/content/content';
import { PixelIcon } from '@/ui';
import { sectionAnchor, sectionHeading } from '../anchors';
import { SiteSection } from '../components/SiteSection';

const { skills } = homepage;

/** "I use these every day" (ticked) and "Comfortable with". */
export function SkillsSection(): ReactElement {
  return (
    <SiteSection id={sectionAnchor('skills')} heading={sectionHeading('skills')}>
      <div className="flex flex-wrap gap-14">
        <div className="min-w-0 flex-[1_1_240px] border-2 border-solid border-site-green bg-white px-14 py-12">
          <h3 className="m-0 mb-8 font-serif text-19 text-site-green">{skills.dailyHeading}</h3>
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {skills.daily.map((skill) => (
              <li key={skill} className="flex items-center gap-8">
                <PixelIcon kind="check" size={16} />
                {skill}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 flex-[1_1_240px] border-2 border-solid border-navy bg-white px-14 py-12">
          <h3 className="m-0 mb-8 font-serif text-19 text-navy">{skills.comfortableHeading}</h3>
          <ul className="m-0 flex flex-col gap-4 pl-20">
            {skills.comfortable.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </SiteSection>
  );
}
