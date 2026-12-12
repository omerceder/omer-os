import { createContext, use } from 'react';
import type { ShellCommand } from './types';

type RunShellCommand = (command: ShellCommand) => void;

/** Lets an app run a shell command, e.g. My Computer's Control Panel previews the screen saver. */
export const ShellCommandContext = createContext<RunShellCommand>(() => undefined);

/** Runs a shell command (Screen Saver, Shut Down) the way the Start menu does. */
export function useShellCommand(): RunShellCommand {
  return use(ShellCommandContext);
}
