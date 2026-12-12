import { pathForRoute, routeForAddress } from '@/app/router/routes';
import { osBrand } from '@/content/content';
import type { AppId } from '@/os/types';

/** What the Run dialog does with what was typed. */
export type RunCommand = { kind: 'open'; app: AppId } | { kind: 'navigate'; path: string };

// Program names a visitor might try, including the classic ones.
const PROGRAMS: Readonly<Record<string, AppId>> = {
  starsurfer: 'browser',
  browser: 'browser',
  iexplore: 'browser',
  mail: 'mail',
  [osBrand.mailName.toLowerCase()]: 'mail',
  outlook: 'mail',
  minesweeper: 'minesweeper',
  winmine: 'minesweeper',
  paint: 'paint',
  mspaint: 'paint',
  'pixel paint': 'paint',
  'my computer': 'myComputer',
  explorer: 'myComputer',
  'recycle bin': 'recycleBin',
  resume: 'resume',
  'resume.pdf': 'resume',
  about: 'about',
  winver: 'about',
};

/**
 * A program name opens that app; anything else is read as an address, so known pages open in
 * the browser and everything unknown leads to the blue screen.
 */
export function resolveRunCommand(input: string, caseStudySlugs: readonly string[]): RunCommand {
  const name = input
    .trim()
    .toLowerCase()
    .replace(/\.exe$/, '');
  const app = PROGRAMS[name];
  if (app) return { kind: 'open', app };
  return { kind: 'navigate', path: pathForRoute(routeForAddress(input, caseStudySlugs)) };
}
