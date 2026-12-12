import type { ReactElement } from 'react';

export interface TagListProps {
  tags: readonly string[];
}

/** Stack chips, e.g. TypeScript · React · Vite. */
export function TagList({ tags }: TagListProps): ReactElement {
  return (
    <p className="m-0 text-12">
      {tags.map((tag, index) => (
        <span key={tag}>
          {index > 0 && ' '}
          <span className="border border-solid border-navy bg-site-tag px-6 py-1">{tag}</span>
        </span>
      ))}
    </p>
  );
}
