import type { ReactElement } from 'react';
import type { CaseStudyResult } from '@/content/types';

export interface ResultTilesProps {
  results: readonly CaseStudyResult[];
}

/** LCD-style numbers: "+40%", "3×"… */
export function ResultTiles({ results }: ResultTilesProps): ReactElement {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-10 p-0">
      {results.map((result) => (
        <li
          key={result.label}
          className="flex min-w-0 flex-[1_1_160px] flex-col items-center gap-6 border-3 border-ridge border-shade bg-black p-12 text-center"
        >
          <span className="font-terminal text-34 leading-none text-site-lime">{result.value}</span>
          <span className="text-13 text-white">{result.label}</span>
        </li>
      ))}
    </ul>
  );
}
