import type { ReactElement } from 'react';
import { aboutOs, profile } from '@/content/content';
import { OS_EDITION, OS_NAME } from './osName';
import { useWindowManagerActions } from '@/os/window-manager/useWindowManager';
import { Button, LinkButton } from '@/ui';
import { AboutBanner } from './AboutBanner';

function Rule(): ReactElement {
  return <span aria-hidden="true" className="etched-horizontal" />;
}

/** About Omer OS. */
export function AboutApp(): ReactElement {
  const { close } = useWindowManagerActions();
  return (
    <div className="flex min-h-0 grow flex-col gap-12 overflow-auto p-12 text-13 leading-[1.5]">
      <AboutBanner />
      <p className="m-0">
        <b>{OS_NAME}</b> {OS_EDITION}
        <br />
        {aboutOs.version}
        <br />
        {aboutOs.copyright}
      </p>
      <Rule />
      <dl className="m-0 grid grid-cols-[92px_minmax(0,1fr)] gap-x-10 gap-y-4">
        {aboutOs.credits.map((credit) => (
          <div key={credit.label} className="contents">
            <dt className="text-muted">{credit.label}</dt>
            <dd className="m-0">{credit.value}</dd>
          </div>
        ))}
      </dl>
      <Rule />
      <p className="m-0">
        This product is licensed to:
        <br />
        <b className="ml-18 inline-block">{aboutOs.licensedTo}</b>
      </p>
      <p className="m-0">{aboutOs.memory}</p>
      <div className="mt-auto flex justify-end gap-8">
        <LinkButton href={profile.sourceUrl} isExternal className="h-32 px-14 text-13">
          Source on GitHub
        </LinkButton>
        <Button
          isDefault
          className="h-32 w-88 text-13 font-bold"
          onClick={() => {
            close('about');
          }}
        >
          OK
        </Button>
      </div>
    </div>
  );
}
