import type { ReactElement } from 'react';
import { homepage, profile, siteLabels } from '@/content/content';
import { PixelIcon } from '@/ui';
import { sectionAnchor, sectionHeading } from '../anchors';
import { PictureFrame } from '../components/PictureFrame';
import { siteButtonClasses } from '../components/siteButtonClasses';
import { SiteSection } from '../components/SiteSection';
import { useSite } from '../siteContext';

const { about } = homepage;

function PersonIcon(): ReactElement {
  return (
    <svg width="72" height="72" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M9 3h6v1h1v1h1v5h-1v1h-1v1H9v-1H8v-1H7V5h1V4h1z" fill="#808080" />
      <path d="M6 14h12v1h1v1h1v5H4v-5h1v-1h1z" fill="#808080" />
    </svg>
  );
}

/** Photo, greeting, short bio, quick facts and the contact buttons. */
export function AboutSection(): ReactElement {
  const { openMail, openResume } = useSite();
  return (
    <SiteSection id={sectionAnchor('about')} heading={sectionHeading('about')}>
      <div className="flex flex-wrap items-start gap-18">
        <figure className="m-0 flex flex-[0_0_160px] flex-col gap-4">
          <PictureFrame
            picture={about.photo}
            placeholder={{
              description: 'Photo placeholder',
              label: about.photoLabel,
              icon: <PersonIcon />,
            }}
            width={160}
            height={180}
            isEager
            className="h-180 w-160 border-4"
          />
          <figcaption className="text-center text-11 text-site-grey">
            {about.photoCaption}
          </figcaption>
        </figure>
        <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-10">
          <p className="m-0 font-serif text-22 leading-[1.3]">
            <b>{about.greeting}</b>
            {about.greetingRest}
          </p>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="m-0">
              {paragraph}
            </p>
          ))}
          <ul className="m-0 pl-20">
            {about.facts.map((fact) => (
              <li key={fact.label}>
                <b>{fact.label}</b> {fact.value}
              </li>
            ))}
            <li>
              <b>{about.availabilityLabel}</b>{' '}
              <span className="font-bold text-site-green">{about.availability}</span>{' '}
              {/* Decoration, so hidden from screen readers. The design's #ff0000 is too faint behind
                  yellow (3.7:1); the darker alert red passes AA (5.3:1). */}
              <span
                aria-hidden="true"
                className="animate-site-blink bg-site-alert px-4 text-11 font-bold text-site-yellow"
              >
                {siteLabels.newBadge}
              </span>
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-8">
            <button
              type="button"
              className={`${siteButtonClasses(true)} px-14`}
              onClick={openResume}
            >
              <PixelIcon kind="doc" size={16} />
              {about.resumeButton}
            </button>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${siteButtonClasses(false)} px-14`}
            >
              <PixelIcon kind="terminal" size={16} />
              {about.githubButton}
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${siteButtonClasses(false)} px-14`}
            >
              <PixelIcon kind="idcard" size={16} />
              {about.linkedinButton}
            </a>
            <button
              type="button"
              className={`${siteButtonClasses(false)} px-14`}
              onClick={openMail}
            >
              <PixelIcon kind="mail" size={16} />
              {about.mailButton}
            </button>
          </div>
        </div>
      </div>
    </SiteSection>
  );
}
