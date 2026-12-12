import { useId, useState, type ReactElement } from 'react';
import { CASE_STUDY_SLUGS } from '@/app/router/caseStudySlugs';
import { useRouter } from '@/app/router/useRouter';
import { runDialog } from '@/content/content';
import { useWindowManagerActions } from '@/os/window-manager/useWindowManager';
import { Button, PixelIcon } from '@/ui';
import { resolveRunCommand } from './logic';

const FOOTER_BUTTON = 'h-28 w-80 text-13';

/** Run…. */
export function RunApp(): ReactElement {
  const { navigate } = useRouter();
  const { open, close } = useWindowManagerActions();
  const [value, setValue] = useState<string>(runDialog.initialValue);
  const inputId = useId();

  function handleSubmit(): void {
    const command = resolveRunCommand(value, CASE_STUDY_SLUGS);
    close('run');
    if (command.kind === 'open') {
      open(command.app);
      return;
    }
    navigate(command.path);
    // A page of the site shows in the browser; the blue screen replaces the desktop by itself.
    if (command.path !== '/404') open('browser');
  }

  return (
    <form
      className="flex min-h-0 grow flex-col gap-12 p-14 text-13"
      onSubmit={(event) => {
        event.preventDefault();
        handleSubmit();
      }}
    >
      <div className="flex items-start gap-12">
        <PixelIcon kind="run" size={32} />
        <p className="m-0 leading-[1.45]">{runDialog.prompt}</p>
      </div>
      <div className="flex items-center gap-8">
        <label htmlFor={inputId}>
          <u>O</u>pen:
        </label>
        <input
          id={inputId}
          type="text"
          value={value}
          // The dialog exists to take this input; focusing it is what the visitor expects.
          // eslint-disable-next-line jsx-a11y/no-autofocus
          autoFocus
          onFocus={(event) => {
            event.target.select();
          }}
          onChange={(event) => {
            setValue(event.target.value);
          }}
          className="box-border h-24 min-w-0 grow border-0 bg-white px-6 font-inherit text-13 bevel-field focus-dotted"
        />
      </div>
      <div className="flex justify-end gap-6">
        <Button type="submit" isDefault className={`${FOOTER_BUTTON} box-border font-bold`}>
          OK
        </Button>
        <Button
          className={FOOTER_BUTTON}
          onClick={() => {
            close('run');
          }}
        >
          Cancel
        </Button>
        <Button disabled className={FOOTER_BUTTON}>
          Browse…
        </Button>
      </div>
    </form>
  );
}
