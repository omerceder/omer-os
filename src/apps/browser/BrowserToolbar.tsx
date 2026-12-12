import type { ReactElement } from 'react';
import { Toolbar, ToolbarButton } from '@/ui';
import { BROWSER_TOOLS, type BrowserToolId } from './browserTools';
import { Throbber } from './Throbber';

export interface BrowserToolbarProps {
  isMobile: boolean;
  /** Which tools can be used right now (Back and Forward follow the history; Stop never). */
  enabledTools: ReadonlySet<BrowserToolId>;
  onTool: (tool: BrowserToolId) => void;
  /** Changes on every page load, so the throbber's comet flies again. */
  loadKey: string;
}

/** Back, Forward, Reload, Home (+ Search, Print, Stop on desktop) and the throbber. */
export function BrowserToolbar({
  isMobile,
  enabledTools,
  onTool,
  loadKey,
}: BrowserToolbarProps): ReactElement {
  return (
    <Toolbar aria-label="Navigation">
      {BROWSER_TOOLS.filter((tool) => !(isMobile && tool.isDesktopOnly)).map((tool) => (
        <ToolbarButton
          key={tool.id}
          icon={tool.icon}
          label={tool.label}
          showLabel={!isMobile}
          disabled={!enabledTools.has(tool.id)}
          className={isMobile ? 'h-44 w-44' : undefined}
          onClick={() => {
            onTool(tool.id);
          }}
        />
      ))}
      <span className="grow" />
      <Throbber key={loadKey} />
    </Toolbar>
  );
}
