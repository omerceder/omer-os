import type { ReactElement } from 'react';
import { homepage, profile } from '@/content/content';
import { PixelIcon } from '@/ui';
import { sectionAnchor, sectionHeading } from '../anchors';
import { siteButtonClasses } from '../components/siteButtonClasses';
import { SiteSection } from '../components/SiteSection';
import { useSite } from '../siteContext';

function Mailbox(): ReactElement {
  return (
    <svg
      width="80"
      height="80"
      viewBox="0 0 20 20"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M4 6h10a4 4 0 0 1 4 4v5H4z" fill="#1084d0" stroke="#000000" strokeWidth="0.6" />
      <path d="M4 6a4 4 0 0 1 4 4v5" fill="#0a5aa0" stroke="#000000" strokeWidth="0.6" />
      <rect x="9" y="15" width="2" height="5" fill="#8b5a2b" />
      <rect x="15" y="3" width="1" height="6" fill="#000000" />
      <rect x="16" y="3" width="3" height="2" fill="#d00000" />
      <rect x="10" y="9" width="6" height="4" fill="#ffffff" stroke="#000000" strokeWidth="0.5" />
    </svg>
  );
}

/** "Please sign my guestbook!": opens Omer Mail. */
export function GuestbookSection(): ReactElement {
  const { openMail } = useSite();
  const { guestbook } = homepage;
  return (
    <SiteSection id={sectionAnchor('guestbook')} heading={sectionHeading('guestbook')}>
      <div className="flex flex-wrap items-center gap-18">
        <Mailbox />
        <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-8">
          <p className="m-0 font-serif text-20 leading-[1.35]">{guestbook.invitation}</p>
          <div className="flex flex-wrap items-center gap-x-14 gap-y-10">
            <button type="button" className={`${siteButtonClasses(true)} px-16`} onClick={openMail}>
              <PixelIcon kind="mail" size={16} />
              {guestbook.button}
            </button>
            <span className="text-13">
              {guestbook.emailIntro} <b>{profile.email}</b>
            </span>
          </div>
        </div>
      </div>
    </SiteSection>
  );
}
