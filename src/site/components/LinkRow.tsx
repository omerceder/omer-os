import { Fragment, type ReactElement } from 'react';
import { cn } from '@/lib/cn';

export interface RowLink {
  label: string;
  href: string;
  isExternal: boolean;
}

export interface LinkRowProps {
  links: readonly RowLink[];
  className?: string;
}

/** "Live demo » | Source code » | Case study »" */
export function LinkRow({ links, className }: LinkRowProps): ReactElement {
  return (
    <p className={cn('m-0 font-bold', className)}>
      {links.map((link, index) => (
        <Fragment key={link.label}>
          {index > 0 && ' | '}
          <a
            href={link.href}
            {...(link.isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {link.label}
          </a>
        </Fragment>
      ))}
    </p>
  );
}
